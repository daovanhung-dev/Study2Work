import { HttpErrorResponse } from '@angular/common/http';
import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';

import { AD23ApiService } from '../data-access/ad23-api.service';
import type { AD23ModerationAction } from '../data-access/ad23-api.service';
import { isPositiveSignedInt64DiscussionId } from '../models/ad23-discussion.models';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD23_SCREEN } from '../models/ad23-screen.model';
import { adminDataError, adminRouteState, loadedFields } from '../../admin-screen-state';
import { renderDiscussionComments, renderDiscussionFields } from '../../admin-screen-renderers';
import type { AdminDiscussion } from '../../admin-api.models';

const MODERATION_ACTIONS: readonly {
  readonly action: AD23ModerationAction;
  readonly label: string;
  readonly description: string;
}[] = [
  { action: 'HIDE', label: 'Ẩn thảo luận', description: 'Chuyển trạng thái sang HIDDEN.' },
  { action: 'LOCK', label: 'Khóa thảo luận', description: 'Chuyển trạng thái sang LOCKED.' },
  {
    action: 'WARN',
    label: 'Ghi nhận cảnh cáo',
    description: 'Ghi vào lịch sử kiểm duyệt; không gửi thông báo cho người dùng.',
  },
];

type PendingAD23Action = AD23ModerationAction | 'DELETE';

@Component({
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad23-page',
  styleUrl: './ad23-page.css',
  templateUrl: './ad23-page.html',
})
export class AD23Page {
  readonly definition = AD23_SCREEN;
  private readonly api = inject(AD23ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly currentDiscussion = signal<AdminDiscussion | null>(null);
  readonly moderationActions = MODERATION_ACTIONS;
  readonly moderationReason = signal('');
  readonly actionPending = signal(false);
  readonly selectedModerationAction = signal<AD23ModerationAction | null>(null);
  readonly deleteConfirmationOpen = signal(false);
  readonly reconciliationAction = signal<PendingAD23Action | null>(null);
  readonly actionFeedback = signal<{ readonly kind: 'success' | 'warning' | 'error'; readonly message: string } | null>(null);
  readonly viewState = adminRouteState(
    this.route,
    'discussionId',
    (discussionId) => {
      this.currentDiscussion.set(null);
      this.moderationReason.set('');
      this.selectedModerationAction.set(null);
      this.deleteConfirmationOpen.set(false);
      this.reconciliationAction.set(null);
      this.actionFeedback.set(null);
      return this.api.getDiscussion(discussionId);
    },
    (page) => {
      const discussion = page.items[0];
      if (!discussion) {
        return { status: 'error', message: 'Không tìm thấy thảo luận theo mã đã chọn.' };
      }
      this.currentDiscussion.set(discussion);
      return loadedFields(renderDiscussionFields(discussion), renderDiscussionComments(discussion));
    },
    isPositiveSignedInt64DiscussionId,
    'Mã thảo luận không hợp lệ.',
  );

  valueFor(label: string): string {
    const discussion = this.currentDiscussion();
    const value = discussion
      ? renderDiscussionFields(discussion).find((field) => field.label === label)?.value
      : this.viewState().fields?.find((field) => field.label === label)?.value;
    return label === 'Trạng thái' ? this.statusLabel(value ?? '—') : value ?? '—';
  }

  get comments(): readonly string[] {
    const discussion = this.currentDiscussion();
    return discussion
      ? renderDiscussionComments(discussion)[0]?.items ?? []
      : this.viewState().sections?.[0]?.items ?? [];
  }

  setModerationReason(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLTextAreaElement)) return;
    this.moderationReason.set(target.value);
    this.actionFeedback.set(null);
  }

  requestModeration(action: AD23ModerationAction): void {
    if (this.actionPending() || this.reconciliationAction()) return;
    if (!this.moderationReason().trim()) {
      this.actionFeedback.set({ kind: 'error', message: 'Nhập lý do kiểm duyệt trước khi chọn thao tác.' });
      return;
    }
    this.deleteConfirmationOpen.set(false);
    this.selectedModerationAction.set(action);
    this.actionFeedback.set(null);
  }

  cancelModeration(): void {
    if (this.actionPending()) return;
    this.selectedModerationAction.set(null);
  }

  confirmModeration(): void {
    const action = this.selectedModerationAction();
    const discussionId = this.route.snapshot.paramMap.get('discussionId');
    const reason = this.moderationReason().trim();
    if (!discussionId || !action || !reason || this.actionPending() || this.reconciliationAction()) return;

    this.actionPending.set(true);
    this.selectedModerationAction.set(null);
    this.actionFeedback.set(null);
    this.api.moderateDiscussion(discussionId, action, reason).pipe(take(1)).subscribe({
      next: (discussion) => {
        this.currentDiscussion.set(discussion);
        this.moderationReason.set('');
        this.actionPending.set(false);
        const messages: Record<AD23ModerationAction, string> = {
          HIDE: 'Đã ẩn thảo luận. Trạng thái mới được cập nhật.',
          LOCK: 'Đã khóa thảo luận. Trạng thái mới được cập nhật.',
          WARN: 'Đã ghi nhận cảnh cáo trong lịch sử kiểm duyệt; hệ thống không gửi thông báo.',
        };
        this.actionFeedback.set({ kind: 'success', message: messages[action] });
      },
      error: (error: unknown) => {
        this.actionPending.set(false);
        if (isAmbiguousFailure(error)) {
          this.reconciliationAction.set(action);
          this.actionFeedback.set({
            kind: 'warning',
            message: action === 'WARN'
              ? 'Chưa thể xác minh cảnh cáo vì API chi tiết không trả nhật ký kiểm duyệt. Thao tác bị khóa để tránh ghi audit trùng.'
              : 'Chưa xác định được trạng thái kiểm duyệt đã đổi hay chưa. Tải lại để đối soát trước khi gửi lại.',
          });
          return;
        }
        this.actionFeedback.set({ kind: 'error', message: moderationErrorMessage(error) });
      },
    });
  }

  beginDelete(): void {
    if (this.actionPending() || this.reconciliationAction()) return;
    this.selectedModerationAction.set(null);
    this.deleteConfirmationOpen.set(true);
    this.actionFeedback.set(null);
  }

  cancelDelete(): void {
    if (this.actionPending()) return;
    this.deleteConfirmationOpen.set(false);
  }

  confirmDelete(): void {
    const discussionId = this.route.snapshot.paramMap.get('discussionId');
    if (!discussionId || !this.deleteConfirmationOpen() || this.actionPending() || this.reconciliationAction()) return;

    this.actionPending.set(true);
    this.deleteConfirmationOpen.set(false);
    this.actionFeedback.set(null);
    this.api.deleteDiscussion(discussionId).pipe(take(1)).subscribe({
      next: () => {
        this.actionPending.set(false);
        this.deleteConfirmationOpen.set(false);
        void this.router.navigateByUrl('/admin/discussions/reported');
      },
      error: (error: unknown) => {
        this.actionPending.set(false);
        if (isAmbiguousFailure(error)) {
          this.reconciliationAction.set('DELETE');
          this.actionFeedback.set({
            kind: 'warning',
            message: 'Chưa xác định được thảo luận đã xóa hay chưa. Tải lại để đối soát trước khi thử lại.',
          });
          return;
        }
        this.actionFeedback.set({ kind: 'error', message: deleteErrorMessage(error) });
      },
    });
  }

  reconcilePendingAction(): void {
    const pending = this.reconciliationAction();
    const discussionId = this.route.snapshot.paramMap.get('discussionId');
    if (!pending || !discussionId || this.actionPending()) return;
    this.actionPending.set(true);
    this.actionFeedback.set(null);
    this.api.getDiscussion(discussionId).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.actionPending.set(false);
        const discussion = envelope.data.items[0];
        if (!discussion) {
          this.actionFeedback.set({ kind: 'error', message: 'Không thể xác minh trạng thái thảo luận mới nhất.' });
          return;
        }
        this.currentDiscussion.set(discussion);
        if (pending === 'DELETE') {
          this.reconciliationAction.set(null);
          this.actionFeedback.set({
            kind: 'warning',
            message: 'Thảo luận vẫn tồn tại trên máy chủ. Hãy xem lại nội dung rồi xác nhận xóa nếu vẫn cần.',
          });
          return;
        }
        if (pending === 'WARN') {
          this.actionFeedback.set({
            kind: 'warning',
            message: 'Đã tải trạng thái thảo luận, nhưng API không cung cấp nhật ký cảnh cáo để xác minh. Thao tác vẫn bị khóa nhằm tránh audit trùng.',
          });
          return;
        }
        const expectedStatus = pending === 'HIDE' ? 'HIDDEN' : 'LOCKED';
        this.reconciliationAction.set(null);
        this.moderationReason.set('');
        this.actionFeedback.set(discussion.status === expectedStatus
          ? { kind: 'success', message: 'Đã xác nhận thảo luận chuyển sang ' + expectedStatus + '.' }
          : { kind: 'warning', message: 'Trạng thái chưa đổi theo yêu cầu. Đã tải dữ liệu mới nhất; nhập lại lý do nếu cần thử lại.' });
      },
      error: (error: unknown) => {
        this.actionPending.set(false);
        if (pending === 'DELETE' && error instanceof HttpErrorResponse && error.status === 404) {
          this.reconciliationAction.set(null);
          void this.router.navigateByUrl('/admin/discussions/reported');
          return;
        }
        this.actionFeedback.set({ kind: 'error', message: 'Không thể đối soát với Study Server. Thao tác vẫn bị khóa.' });
      },
    });
  }

  private statusLabel(status: string): string {
    return ({
      VISIBLE: 'Đang hiển thị',
      HIDDEN: 'Đã ẩn',
      LOCKED: 'Đã khóa',
    } as Readonly<Record<string, string>>)[status] ?? status;
  }
}

function isAmbiguousFailure(error: unknown): boolean {
  return !(error instanceof HttpErrorResponse && error.status >= 400 && error.status < 500);
}

function moderationErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse && error.status === 422) {
    return 'Study Server từ chối lý do hoặc trạng thái hiện tại của thảo luận. Lý do vẫn được giữ.';
  }
  return adminDataError(error).message ?? 'Không thể hoàn tất tác vụ.';
}

function deleteErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse && error.status === 404) {
    return 'Thảo luận không còn tồn tại hoặc đã bị xóa.';
  }
  return adminDataError(error).message ?? 'Không thể xóa thảo luận.';
}
