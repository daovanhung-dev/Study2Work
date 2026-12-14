import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD24ApiService } from '../data-access/ad24-api.service';
import {
  createAD24DefaultRange,
  formatAD24Count,
  parseAD24Report,
  type AD24Filters,
  type AD24ReportDay,
  type AD24Report,
  type AD24Segment,
} from '../models/ad24-report.model';

interface AD24ChartLine {
  readonly key: string;
  readonly label: string;
  readonly color: string;
  readonly points: string;
}

@Component({
  imports: [DatePipe, FormsModule, RouterLink, StudyIcon],
  selector: 'study-ad24-page',
  styleUrl: './ad24-page.css',
  templateUrl: './ad24-page.html',
})
export class AD24Page implements OnInit, OnDestroy {
  private readonly api = inject(AD24ApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private reportRequest: Subscription | null = null;

  readonly segments: readonly { value: AD24Segment | ''; label: string }[] = [
    { value: '', label: 'Tất cả hoạt động' },
    { value: 'learning', label: 'Học tập' },
    { value: 'community', label: 'Thảo luận cộng đồng' },
  ];
  readonly formatCount = formatAD24Count;

  private defaultRange = createAD24DefaultRange();
  fromDate = this.defaultRange.from;
  toDate = this.defaultRange.to;
  segment: AD24Segment | '' = '';
  status: 'loading' | 'ready' | 'error' = 'loading';
  report: AD24Report | null = null;
  visibleMetricKeys = new Set<string>();
  errorMessage = '';
  filterError = '';
  appliedFilters: AD24Filters = { ...this.defaultRange, segment: '' };

  ngOnInit(): void {
    this.loadReport(this.appliedFilters);
  }

  ngOnDestroy(): void {
    this.reportRequest?.unsubscribe();
  }

  applyFilters(): void {
    this.filterError = '';
    if (!isISODate(this.fromDate) || !isISODate(this.toDate)) {
      this.filterError = 'Chọn ngày bắt đầu và ngày kết thúc hợp lệ.';
      this.changeDetector.markForCheck();
      return;
    }
    if (this.fromDate > this.toDate) {
      this.filterError = 'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.';
      this.changeDetector.markForCheck();
      return;
    }
    if (inclusiveDays(this.fromDate, this.toDate) > 366) {
      this.filterError = 'Khoảng ngày tối đa là 366 ngày.';
      this.changeDetector.markForCheck();
      return;
    }

    this.appliedFilters = { from: this.fromDate, to: this.toDate, segment: this.segment };
    this.loadReport(this.appliedFilters);
  }

  resetFilters(): void {
    this.defaultRange = createAD24DefaultRange();
    this.fromDate = this.defaultRange.from;
    this.toDate = this.defaultRange.to;
    this.segment = '';
    this.filterError = '';
    this.appliedFilters = { ...this.defaultRange, segment: '' };
    this.loadReport(this.appliedFilters);
  }

  refresh(): void {
    this.loadReport(this.appliedFilters);
  }

  toggleMetric(key: string, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const next = new Set(this.visibleMetricKeys);
    if (target.checked) next.add(key);
    else next.delete(key);
    this.visibleMetricKeys = next;
  }

  dailyValue(day: AD24ReportDay, key: string): string {
    return day.metrics.find((metric) => metric.key === key)?.value ?? '0';
  }

  get chartMaximum(): string {
    const values = this.report?.series.flatMap((day) => day.metrics.map((metric) => BigInt(metric.value))) ?? [];
    const maximum = values.reduce((current, value) => value > current ? value : current, 0n);
    return formatAD24Count(maximum.toString());
  }

  get chartLines(): AD24ChartLine[] {
    const report = this.report;
    if (!report?.series.length) return [];
    const colors = ['#2457c5', '#12a88a', '#e47a2e', '#8754c7'];
    const maximumValue = report.series
      .flatMap((day) => day.metrics)
      .reduce((current, metric) => {
        const value = BigInt(metric.value);
        return value > current ? value : current;
      }, 0n) || 1n;
    return report.metrics
      .filter((metric) => this.visibleMetricKeys.has(metric.key))
      .map((metric, metricIndex) => {
        const points = report.series.map((day, index) => {
          const x = report.series.length === 1 ? 450 : 48 + (index / (report.series.length - 1)) * 804;
          const value = BigInt(day.metrics.find((item) => item.key === metric.key)?.value ?? '0');
          const ratio = Number((value * 1_000_000n) / maximumValue) / 1_000_000;
          const y = 220 - ratio * 190;
          return `${x.toFixed(2)},${y.toFixed(2)}`;
        }).join(' ');
        return {
          key: metric.key,
          label: metric.label,
          color: colors[metricIndex % colors.length],
          points,
        };
      });
  }

  get chartDateLabels(): readonly string[] {
    const days = this.report?.series ?? [];
    if (!days.length) return [];
    const middle = days[Math.floor((days.length - 1) / 2)];
    return [...new Set([days[0].date, middle.date, days[days.length - 1].date])];
  }

  private loadReport(filters: AD24Filters): void {
    this.reportRequest?.unsubscribe();
    this.status = 'loading';
    this.report = null;
    this.errorMessage = '';
    this.changeDetector.markForCheck();
    this.reportRequest = this.api.getReport(filters).subscribe({
      next: (envelope) => {
        const report = parseAD24Report(envelope, filters);
        if (!report) {
          this.showError('Dữ liệu báo cáo chưa đúng định dạng.');
          return;
        }
        this.report = report;
        this.visibleMetricKeys = new Set(report.metrics.map((metric) => metric.key));
        this.status = 'ready';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => this.showError(this.messageFor(error)),
    });
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.status = 'error';
    this.changeDetector.markForCheck();
  }

  private messageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) return 'Phiên Admin không còn hợp lệ. Vui lòng đăng nhập lại.';
      if (error.status === 403) return 'Phiên Admin không có quyền xem báo cáo này.';
      if (error.status === 422) return 'Khoảng ngày hoặc phân khúc chưa hợp lệ.';
      if (error.status === 404 || error.status === 501) {
        return 'Báo cáo này hiện chưa được hỗ trợ.';
      }
      if (error.status === 0) return 'Không thể kết nối. Hãy thử lại.';
    }
    return 'Không thể tải báo cáo lúc này. Hãy thử lại.';
  }
}

function isISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function inclusiveDays(from: string, to: string): number {
  return Math.floor((Date.parse(`${to}T00:00:00.000Z`) - Date.parse(`${from}T00:00:00.000Z`)) / 86_400_000) + 1;
}
