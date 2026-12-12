import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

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
  readonly deleteConfirmationOpen = signal(false);
  readonly actionFeedback = signal<{ readonly kind: 'success' | 'error'; readonly message: string } | null>(null);
  readonly viewState = adminRouteState(
    this.route,
    'discussionId',
    (discussionId) => {
      this.currentDiscussion.set(null);
      this.moderationReason.set('');
      this.deleteConfirmationOpen.set(false);
      this.actionFeedback.set(null);
      return this.api.getDiscussion(discussionId);
    },
    (page) => {
      const discussion = page.items[0];
      if (!discussion) {
        return { status: 'error', message: 'API #98 không trả thảo luận cho mã đã yêu cầu.' };
      }
      this.currentDiscussion.set(discussion);
      return loadedFields(renderDiscussionFields(discussion), renderDiscussionComments(discussion));
    },
    isPositiveSignedInt64DiscussionId,
    'Mã thảo luận trên đường dẫn phải là số nguyên dương trong giới hạn signed 64-bit.',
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
    this.moderationReason.set((event.target as HTMLTextAreaElement).value);
    this.actionFeedback.set(null);
  }

  submitModeration(action: AD23ModerationAction): void {
    const discussionId = this.route.snapshot.paramMap.get('discussionId');
    const reason = this.moderationReason().trim();
    if (!discussionId || !reason || this.actionPending()) return;

    this.actionPending.set(true);
    this.deleteConfirmationOpen.set(false);
    this.actionFeedback.set(null);
    this.api.moderateDiscussion(discussionId, action, reason).subscribe({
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
        this.actionFeedback.set({ kind: 'error', message: adminDataError(error).message ?? 'Không thể hoàn tất tác vụ.' });
      },
    });
  }

  beginDelete(): void {
    this.deleteConfirmationOpen.set(true);
    this.actionFeedback.set(null);
  }

  cancelDelete(): void {
    this.deleteConfirmationOpen.set(false);
  }

  confirmDelete(): void {
    const discussionId = this.route.snapshot.paramMap.get('discussionId');
    if (!discussionId || this.actionPending()) return;

    this.actionPending.set(true);
    this.actionFeedback.set(null);
    this.api.deleteDiscussion(discussionId).subscribe({
      next: () => {
        this.actionPending.set(false);
        this.deleteConfirmationOpen.set(false);
        void this.router.navigateByUrl('/admin/discussions/reported');
      },
      error: (error: unknown) => {
        this.actionPending.set(false);
        this.actionFeedback.set({ kind: 'error', message: adminDataError(error).message ?? 'Không thể xóa thảo luận.' });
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
