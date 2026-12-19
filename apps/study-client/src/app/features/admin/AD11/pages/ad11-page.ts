import { HttpErrorResponse } from '@angular/common/http';
import { AsyncPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, tap } from 'rxjs';

import { AD11ApiService } from '../data-access/ad11-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD11_SCREEN } from '../models/ad11-screen.model';
import { adminRouteState, isSignedInt64RouteId, loadedFields } from '../../admin-screen-state';
import { renderContentFields } from '../../admin-screen-renderers';
import type { AdminScreenField } from '../../../../shared/ui/admin-screen.model';
import type { AdminContent, AdminReviewAsset } from '../../admin-api.models';
import { SowiMarkdownPipe } from '../../../../shared/sowi-assistant/sowi-markdown.pipe';

type ReviewDecision = 'approve' | 'reject';
type ReviewOperation = 'idle' | 'submitting' | 'reconciling' | 'blocked';

@Component({
  imports: [AsyncPipe, RouterLink, StudyIcon, SowiMarkdownPipe],
  selector: 'study-ad11-page',
  templateUrl: './ad11-page.html',
})
export class AD11Page {
  readonly definition = AD11_SCREEN;
  private readonly api = inject(AD11ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly currentContent = signal<AdminContent | null>(null);
  readonly reason = signal('');
  readonly confirmation = signal<ReviewDecision | null>(null);
  readonly operation = signal<ReviewOperation>('idle');
  readonly actionMessage = signal<string | null>(null);
  readonly actionError = signal<string | null>(null);
  readonly videoFailed = signal(false);
  readonly routeContentId = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('contentId')),
      tap(() => this.resetForRouteChange()),
    ),
    { initialValue: null },
  );
  readonly viewState = adminRouteState(
    this.route,
    'contentId',
    (contentId) => this.api.getContent(contentId),
    (content) => {
      this.currentContent.set(content);
      return loadedFields(renderContentFields(content));
    },
    isSignedInt64RouteId,
    'Mã nội dung không hợp lệ.',
    'DESIGN_RESOURCE_RETRIEVED',
  );

  readonly hasLoadedContent = computed(
    () => this.viewState().status === 'loaded' && this.currentContent() !== null,
  );
  readonly canDecide = computed(() => {
    const content = this.currentContent();
    const rawId = this.routeContentId();
    return this.hasLoadedContent()
      && this.operation() === 'idle'
      && this.confirmation() === null
      && rawId !== null
      && isSignedInt64RouteId(rawId)
      && content !== null
      && Number.isSafeInteger(content.id)
      && BigInt(content.id) === BigInt(rawId)
      && content.status === 'PENDING_REVIEW';
  });
  readonly canReject = computed(() => this.canDecide() && this.reason().trim().length > 0);
  readonly isBusy = computed(() => this.operation() === 'submitting' || this.operation() === 'reconciling');

  get metadataFields(): readonly AdminScreenField[] {
    const content = this.currentContent();
    return content
      ? renderContentFields(content).filter((field) => field.label !== 'Payload')
      : [];
  }

  get payloadPreview(): string | null {
    const content = this.currentContent();
    return content
      ? renderContentFields(content).find((field) => field.label === 'Payload')?.value ?? null
      : null;
  }

  get contentTitle(): string {
    return this.currentContent()?.title ?? 'Nội dung thẩm định';
  }

  get contentStatusLabel(): string {
    switch (this.currentContent()?.status) {
      case 'PUBLISHED':
        return 'Đã xuất bản';
      case 'PENDING_REVIEW':
        return 'Đang chờ duyệt';
      case 'APPROVED':
        return 'Đã phê duyệt';
      case 'REJECTED':
        return 'Đã từ chối';
      case undefined:
        return 'Chưa tải trạng thái';
      default:
        return `Trạng thái: ${this.currentContent()?.status}`;
    }
  }

  get lessonPreview() {
    return this.currentContent()?.content_type === 'LESSON'
      ? this.currentContent()?.lesson_preview ?? null
      : null;
  }

  get videoAsset(): AdminReviewAsset | null {
    return this.lessonPreview?.assets.find((asset) => asset.content_type.toLowerCase().startsWith('video/')) ?? null;
  }

  get hasVideoPreview(): boolean {
    return this.videoAsset !== null || Boolean(this.lessonPreview?.video_url);
  }

  get videoTitle(): string {
    return this.videoAsset?.name ?? 'Video bài giảng';
  }

  videoUrl(): string | null {
    if (this.videoFailed()) return null;
    const raw = this.videoAsset?.url ?? this.lessonPreview?.video_url;
    return raw ? safeHttpUrl(raw) : null;
  }

  assetUrl(asset: AdminReviewAsset): string | null {
    return safeHttpUrl(asset.url);
  }

  updateReason(value: string): void {
    this.reason.set(value);
    this.actionError.set(null);
    this.actionMessage.set(null);
  }

  requestDecision(decision: ReviewDecision): void {
    if (!this.canDecide()) {
      return;
    }
    if (decision === 'reject' && this.reason().trim().length === 0) {
      this.actionError.set('Nhập lý do từ chối trước khi tiếp tục.');
      return;
    }
    this.actionError.set(null);
    this.actionMessage.set(null);
    this.confirmation.set(decision);
  }

  cancelDecision(): void {
    this.confirmation.set(null);
    this.actionError.set(null);
  }

  confirmDecision(): void {
    const decision = this.confirmation();
    const rawId = this.routeContentId();
    const content = this.currentContent();
    if (!decision || content === null || !this.canConfirmCurrentContent(rawId, content)) {
      return;
    }

    const reason = this.reason().trim();
    if (decision === 'reject' && reason.length === 0) {
      this.actionError.set('Nhập lý do từ chối trước khi tiếp tục.');
      return;
    }

    const expectedStatus = decision === 'approve'
      ? content.content_type === 'LESSON' ? 'PUBLISHED' : 'APPROVED'
      : 'REJECTED';
    this.confirmation.set(null);
    this.operation.set('submitting');
    this.actionError.set(null);
    this.actionMessage.set('Đang gửi quyết định kiểm duyệt…');

    const request = decision === 'approve'
      ? this.api.approveContent(rawId)
      : this.api.rejectContent(rawId, reason);

    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (envelope) => {
        if (this.routeContentId() !== rawId) {
          return;
        }
        if (
          envelope.success === true
          && envelope.businessCode === 'DESIGN_RESOURCE_UPDATED'
          && isDecisionResponseFor(envelope.data, rawId, expectedStatus)
        ) {
          this.currentContent.set(envelope.data);
          this.operation.set('idle');
          this.reason.set('');
          this.actionMessage.set(
            decision === 'approve'
              ? content.content_type === 'LESSON'
                ? 'Bài giảng đã được Admin phê duyệt và xuất bản.'
                : 'Nội dung đã chuyển sang trạng thái Đã phê duyệt.'
              : 'Nội dung đã chuyển sang trạng thái Đã từ chối. Lý do đã được lưu; luồng này không gửi thông báo cho giảng viên.',
          );
          return;
        }
        this.reconcileDecision(rawId, expectedStatus, 'Phản hồi không xác nhận được kết quả. Đã nạp lại trạng thái hiện tại.');
      },
      error: (error: unknown) => {
        if (this.routeContentId() !== rawId) {
          return;
        }
        const status = error instanceof HttpErrorResponse ? error.status : 0;
        if (status === 404) {
          this.currentContent.set(null);
          this.operation.set('blocked');
          this.actionMessage.set(null);
          this.actionError.set('Không tìm thấy nội dung này hoặc nội dung đã bị xóa. Tải lại để kiểm tra trạng thái.');
          return;
        }
        if (status === 401 || status === 403) {
          this.operation.set('blocked');
          this.actionMessage.set(null);
          this.actionError.set(
            status === 401
              ? 'Phiên Admin không còn hiệu lực. Đăng nhập lại rồi tải lại nội dung.'
              : 'Tài khoản hiện tại không có quyền thực hiện quyết định này.',
          );
          return;
        }
        this.reconcileDecision(
          rawId,
          expectedStatus,
          status === 422
            ? 'Máy chủ không áp dụng quyết định. Trạng thái nội dung đã được tải lại.'
            : 'Không xác định được kết quả gửi. Đã tải lại nội dung để đối soát trước khi thử lại.',
        );
      },
    });
  }

  reloadContent(): void {
    const rawId = this.routeContentId();
    if (!rawId || !isSignedInt64RouteId(rawId) || this.isBusy()) {
      return;
    }
    this.reconcileDecision(rawId, null, '');
  }

  private canConfirmCurrentContent(rawId: string | null, content: AdminContent | null): rawId is string {
    return this.operation() === 'idle'
      && rawId !== null
      && isSignedInt64RouteId(rawId)
      && content !== null
      && Number.isSafeInteger(content.id)
      && BigInt(content.id) === BigInt(rawId)
      && content.status === 'PENDING_REVIEW';
  }

  private reconcileDecision(rawId: string, expectedStatus: string | null, fallbackMessage: string): void {
    this.operation.set('reconciling');
    this.confirmation.set(null);
    this.actionError.set(null);
    this.actionMessage.set('Đang tải lại trạng thái nội dung…');
    this.api.getContent(rawId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (envelope) => {
        if (this.routeContentId() !== rawId) {
          return;
        }
        if (
          envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isDetailResponseFor(envelope.data, rawId)
        ) {
          this.blockAfterReconciliation('Không thể xác minh nội dung hiện tại. Tải lại trước khi gửi quyết định khác.');
          return;
        }

        this.currentContent.set(envelope.data);
        this.operation.set('idle');
        if (expectedStatus !== null && envelope.data.status === expectedStatus) {
          this.reason.set('');
          this.actionMessage.set(
            expectedStatus === 'PUBLISHED'
              ? 'Trạng thái mới xác nhận bài giảng đã được phê duyệt và xuất bản.'
              : expectedStatus === 'APPROVED'
                ? 'Trạng thái mới xác nhận nội dung đã được phê duyệt.'
              : 'Trạng thái mới xác nhận nội dung đã bị từ chối. Lý do đã được lưu; luồng này không gửi thông báo cho giảng viên.',
          );
          return;
        }

        this.actionMessage.set(expectedStatus === null ? 'Đã tải lại trạng thái nội dung.' : null);
        if (envelope.data.status === 'PENDING_REVIEW') {
          this.actionError.set(expectedStatus === null ? null : fallbackMessage);
        } else if (expectedStatus !== null) {
          this.actionError.set(`Nội dung đã đổi sang trạng thái “${this.contentStatusLabel}”. Quyết định mới không được gửi lại.`);
        }
      },
      error: () => {
        if (this.routeContentId() !== rawId) {
          return;
        }
        this.blockAfterReconciliation('Không thể xác minh trạng thái nội dung. Tải lại trước khi gửi quyết định khác.');
      },
    });
  }

  private blockAfterReconciliation(message: string): void {
    this.currentContent.set(null);
    this.operation.set('blocked');
    this.actionMessage.set(null);
    this.actionError.set(message);
  }

  private resetForRouteChange(): void {
    this.currentContent.set(null);
    this.reason.set('');
    this.confirmation.set(null);
    this.operation.set('idle');
    this.actionMessage.set(null);
    this.actionError.set(null);
    this.videoFailed.set(false);
  }
}

function isDetailResponseFor(value: unknown, rawId: string): value is AdminContent {
  if (!isAdminContent(value) || !Number.isSafeInteger(value.id)) {
    return false;
  }
  return BigInt(value.id) === BigInt(rawId);
}

function isDecisionResponseFor(
  value: unknown,
  rawId: string,
  expectedStatus: string,
): value is AdminContent {
  return isDetailResponseFor(value, rawId) && value.status === expectedStatus;
}

function isAdminContent(value: unknown): value is AdminContent {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const content = value as Partial<AdminContent>;
  return typeof content.id === 'number'
    && Number.isInteger(content.id)
    && typeof content.course_id === 'number'
    && Number.isInteger(content.course_id)
    && typeof content.content_type === 'string'
    && typeof content.title === 'string'
    && typeof content.status === 'string'
    && typeof content.order === 'number'
    && Number.isInteger(content.order)
    && typeof content.payload === 'object'
    && content.payload !== null
    && !Array.isArray(content.payload)
    && (content.parent_id === undefined || content.parent_id === null || typeof content.parent_id === 'number')
    && (content.lesson_preview === undefined || content.lesson_preview === null || isLessonPreview(content.lesson_preview));
}

function isLessonPreview(value: unknown): boolean {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const preview = value as Record<string, unknown>;
  return Number.isSafeInteger(preview['id'])
    && Number.isSafeInteger(preview['course_id'])
    && typeof preview['title'] === 'string'
    && (typeof preview['content'] === 'string' || preview['content'] === null)
    && (typeof preview['video_url'] === 'string' || preview['video_url'] === null)
    && Number.isInteger(preview['order'])
    && typeof preview['status'] === 'string'
    && Array.isArray(preview['assets'])
    && preview['assets'].every(isReviewAsset);
}

function isReviewAsset(value: unknown): value is AdminReviewAsset {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const asset = value as Record<string, unknown>;
  return typeof asset['id'] === 'string'
    && typeof asset['name'] === 'string'
    && typeof asset['url'] === 'string'
    && typeof asset['content_type'] === 'string'
    && Number.isSafeInteger(asset['size_bytes'])
    && typeof asset['status'] === 'string';
}

function safeHttpUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}
