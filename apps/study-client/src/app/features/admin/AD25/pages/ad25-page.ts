import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { exhaustMap, take, takeWhile, tap, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD25ApiService, parseAD25ExportAsset } from '../data-access/ad25-api.service';
import {
  businessDateKey,
  getAD25PeriodRange,
  isValidAD25DateRange,
  type AD25ExportFilters,
  type AD25ExportFormat,
  type AD25ExportOperation,
  type AD25PeriodPreset,
  type AD25SegmentSelection,
} from '../models/ad25-export.models';
import { AD25_SCREEN } from '../models/ad25-screen.model';

const OPERATION_POLL_INTERVAL_MS = 3_000;
const MAX_OPERATION_POLLS = 61;

type AD25Activity = 'idle' | 'submitting' | 'polling' | 'paused' | 'poll-error' | 'request-error';

@Component({
  imports: [DatePipe, RouterLink, StudyIcon],
  selector: 'study-ad25-page',
  templateUrl: './ad25-page.html',
})
export class AD25Page {
  private readonly api = inject(AD25ApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly definition = AD25_SCREEN;
  readonly today = businessDateKey();
  readonly selectedFormat = signal<AD25ExportFormat>('CSV');
  readonly selectedSegment = signal<AD25SegmentSelection>('all');
  readonly selectedPeriod = signal<AD25PeriodPreset>('month');
  readonly customFromDate = signal(`${this.today.slice(0, 7)}-01`);
  readonly customToDate = signal(this.today);
  readonly operation = signal<AD25ExportOperation | null>(null);
  readonly activity = signal<AD25Activity>('idle');
  readonly errorMessage = signal('');
  readonly downloadLinkExpiresAt = signal<number | null>(null);
  private downloadLinkTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.downloadLinkTimer) clearTimeout(this.downloadLinkTimer);
    });
  }

  readonly periodRange = computed(() => getAD25PeriodRange(
    this.selectedPeriod(),
    this.today,
    this.customFromDate(),
    this.customToDate(),
  ));
  readonly isDateRangeValid = computed(() => isValidAD25DateRange(this.periodRange(), this.today));
  readonly hasActiveOperation = computed(() => {
    const status = this.operation()?.status;
    return status === 'QUEUED' || status === 'RUNNING';
  });
  readonly canSubmit = computed(() => this.isDateRangeValid()
    && this.activity() !== 'submitting'
    && this.activity() !== 'polling'
    && !this.hasActiveOperation());
  readonly canCheckOperation = computed(() => this.hasActiveOperation()
    && this.activity() !== 'polling');
  readonly canRefreshDownload = computed(() => this.operation()?.status === 'COMPLETED'
    && this.activity() !== 'polling');

  setFormat(value: AD25ExportFormat): void {
    this.selectedFormat.set(value);
  }

  setSegment(value: AD25SegmentSelection): void {
    this.selectedSegment.set(value);
  }

  setPeriod(value: AD25PeriodPreset): void {
    this.selectedPeriod.set(value);
  }

  setCustomFromDate(value: string): void {
    this.customFromDate.set(value);
  }

  setCustomToDate(value: string): void {
    this.customToDate.set(value);
  }

  submitExport(): void {
    if (!this.canSubmit()) {
      return;
    }

    this.activity.set('submitting');
    this.errorMessage.set('');
    this.operation.set(null);
    const range = this.periodRange();
    const selectedSegment = this.selectedSegment();
    const filters: AD25ExportFilters = {
      from: range.from,
      to: range.to,
      ...(selectedSegment === 'all' ? {} : { segment: selectedSegment }),
    };

    this.api.requestExport(filters, this.selectedFormat())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (operation) => {
          this.acceptOperation(operation);
          if (this.hasActiveOperation()) {
            this.pollOperation(operation.id);
          } else {
            this.activity.set('idle');
          }
        },
        error: (error: unknown) => {
          this.activity.set('request-error');
          this.errorMessage.set(toUserMessage(error, 'Không thể tạo yêu cầu xuất báo cáo.'));
        },
      });
  }

  checkOperation(): void {
    const operation = this.operation();
    if (!operation || this.activity() === 'polling') {
      return;
    }
    this.pollOperation(operation.id);
  }

  refreshDownloadLink(): void {
    const operation = this.operation();
    if (operation?.status !== 'COMPLETED' || this.activity() === 'polling') {
      return;
    }

    this.activity.set('polling');
    this.errorMessage.set('');
    this.api.getOperation(operation.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updated) => {
          this.acceptOperation(updated);
          this.activity.set('idle');
        },
        error: (error: unknown) => {
          this.activity.set('poll-error');
          this.errorMessage.set(toUserMessage(error, 'Không thể làm mới liên kết tải xuống.'));
        },
      });
  }

  statusLabel(): string {
    if (this.activity() === 'submitting') return 'Đang gửi yêu cầu';
    if (this.activity() === 'request-error') return 'Yêu cầu chưa được chấp nhận';
    if (this.activity() === 'polling') return 'Đang cập nhật trạng thái';

    const status = this.operation()?.status;
    if (status === 'QUEUED') return this.activity() === 'paused' ? 'Đang chờ xử lý' : 'Đã vào hàng đợi';
    if (status === 'RUNNING') return this.activity() === 'paused' ? 'Đang tạo tệp' : 'Đang tạo tệp';
    if (status === 'COMPLETED') return this.activity() === 'poll-error'
      ? 'Chưa làm mới được liên kết'
      : 'Hoàn tất';
    if (status === 'FAILED') return 'Không thể tạo tệp';
    if (this.activity() === 'poll-error') return 'Không thể cập nhật trạng thái';
    return 'Chưa phát sinh tác vụ';
  }

  statusDescription(): string {
    if (this.activity() === 'submitting') return 'Đang gửi cấu hình đã chọn tới hàng đợi xuất báo cáo.';
    if (this.activity() === 'request-error') return 'Kiểm tra thông báo lỗi bên dưới rồi thử lại.';
    if (this.activity() === 'polling') return 'Đang kiểm tra tiến trình qua API #18.';
    if (this.activity() === 'poll-error') return 'Yêu cầu vẫn được giữ lại. Hãy kiểm tra lại trạng thái hoặc liên kết.';

    const operation = this.operation();
    if (operation?.status === 'QUEUED') {
      return this.activity() === 'paused'
        ? 'Tác vụ vẫn đang chờ. Bạn có thể kiểm tra lại mà không tạo tác vụ mới.'
        : 'Tác vụ đã được chấp nhận và đang chờ worker xử lý.';
    }
    if (operation?.status === 'RUNNING') {
      return this.activity() === 'paused'
        ? 'Tác vụ vẫn đang chạy. Bạn có thể kiểm tra lại tiến trình.'
        : 'Worker đang tạo báo cáo. Trạng thái sẽ tự cập nhật.';
    }
    if (operation?.status === 'COMPLETED') {
      return this.downloadUrl()
        ? 'Tệp đã sẵn sàng. Liên kết tải có hiệu lực trong 5 phút; tệp được lưu tối đa 24 giờ.'
        : this.assetExpired()
          ? 'Tệp đã hết thời hạn lưu 24 giờ. Hãy tạo yêu cầu xuất mới.'
          : 'Tệp đã hoàn tất nhưng chưa có liên kết tải. Hãy làm mới liên kết hoặc tạo lại yêu cầu.';
    }
    if (operation?.status === 'FAILED') {
      return resultMessage(operation.result) ?? 'Tác vụ thất bại sau các lần thử của worker. Hãy tạo yêu cầu mới.';
    }
    return 'Chọn bộ lọc và định dạng, sau đó bắt đầu tác vụ xuất.';
  }

  downloadUrl(): string | null {
    const asset = this.operation() ? this.apiAsset() : null;
    const linkExpiresAt = this.downloadLinkExpiresAt();
    return asset?.downloadUrl
      && linkExpiresAt !== null
      && linkExpiresAt > Date.now()
      && Date.parse(asset.expiresAt) > Date.now()
      ? asset.downloadUrl
      : null;
  }

  assetFormat(): string {
    return this.apiAsset()?.format ?? this.selectedFormat();
  }

  assetExpired(): boolean {
    const asset = this.apiAsset();
    return !!asset && Date.parse(asset.expiresAt) <= Date.now();
  }

  private apiAsset() {
    const operation = this.operation();
    return operation ? parseAD25ExportAsset(operation) : null;
  }

  private acceptOperation(operation: AD25ExportOperation): void {
    this.operation.set(operation);
    this.errorMessage.set('');
    const asset = parseAD25ExportAsset(operation);
    if (this.downloadLinkTimer) clearTimeout(this.downloadLinkTimer);
    this.downloadLinkTimer = null;
    if (asset?.downloadUrl) {
      this.downloadLinkExpiresAt.set(Date.now() + 5 * 60 * 1000);
      this.downloadLinkTimer = setTimeout(() => {
        this.downloadLinkExpiresAt.set(null);
        this.downloadLinkTimer = null;
      }, 5 * 60 * 1000);
    } else {
      this.downloadLinkExpiresAt.set(null);
    }
  }

  private pollOperation(operationId: string): void {
    this.activity.set('polling');
    this.errorMessage.set('');

    timer(0, OPERATION_POLL_INTERVAL_MS).pipe(
      exhaustMap(() => this.api.getOperation(operationId)),
      tap((operation) => this.acceptOperation(operation)),
      takeWhile((operation) => operation.status === 'QUEUED' || operation.status === 'RUNNING', true),
      take(MAX_OPERATION_POLLS),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      error: (error: unknown) => {
        this.activity.set('poll-error');
        this.errorMessage.set(toUserMessage(error, 'Không thể cập nhật trạng thái tác vụ.'));
      },
      complete: () => {
        this.activity.set(this.hasActiveOperation() ? 'paused' : 'idle');
      },
    });
  }
}

function toUserMessage(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse && isRecord(error.error)) {
    const responseMessage = error.error['message'];
    if (typeof responseMessage === 'string' && responseMessage.trim()) {
      return responseMessage;
    }
  }
  return fallback;
}

function resultMessage(result: Readonly<Record<string, unknown>> | null): string | null {
  const message = result?.['message'];
  return typeof message === 'string' && message.trim() ? message : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
