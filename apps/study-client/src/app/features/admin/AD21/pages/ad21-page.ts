import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdminSessionError } from '../../../../core/auth/admin-session.service';

import { AD21ApiService } from '../data-access/ad21-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD21_SCREEN } from '../models/ad21-screen.model';
import { adminRouteState, loadedFields } from '../../admin-screen-state';
import { renderNotificationStatusFields } from '../../admin-screen-renderers';
import type { AdminNotification } from '../../admin-api.models';

type NotificationActionStatus = 'idle' | 'saving' | 'success' | 'error' | 'unconfirmed' | 'deleted' | 'missing';
type PendingMutation = 'update' | 'delete' | null;

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad21-page',
  templateUrl: './ad21-page.html',
})
export class AD21Page {
  readonly definition = AD21_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly api = inject(AD21ApiService);
  readonly viewState = adminRouteState(
    this.route,
    'notificationId',
    (notificationId) => this.api.getStatus(notificationId),
    (notification) => loadedFields(renderNotificationStatusFields(notification)),
    isPositiveSignedInt64NotificationId,
    'Mã thông báo không hợp lệ.',
  );
  readonly notificationSnapshot = signal<AdminNotification | null>(null);
  readonly isEditing = signal(false);
  readonly editTitle = signal('');
  readonly editContent = signal('');
  readonly deleteConfirmationOpen = signal(false);
  readonly deleteAcknowledged = signal(false);
  readonly requiresStatusRefresh = signal(false);
  readonly actionStatus = signal<NotificationActionStatus>('idle');
  readonly actionMessage = signal('');

  private pendingMutation: PendingMutation = null;

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.notificationSnapshot.set(null);
      this.isEditing.set(false);
      this.deleteConfirmationOpen.set(false);
      this.deleteAcknowledged.set(false);
      this.actionStatus.set('idle');
      this.actionMessage.set('');
      this.requiresStatusRefresh.set(false);
      this.pendingMutation = null;
    });
  }

  get canStartMutation(): boolean {
    const notificationId = this.valueFor('Mã thông báo');
    return this.viewState().status === 'loaded'
      && this.valueFor('Trạng thái tổng hợp') === 'QUEUED'
      && isPositiveSignedInt64NotificationId(notificationId)
      && Number.isSafeInteger(Number(notificationId))
      && !this.isEditing()
      && !this.deleteConfirmationOpen()
      && !this.requiresStatusRefresh()
      && !this.isActionLocked;
  }

  get isActionLocked(): boolean {
    return ['saving', 'unconfirmed', 'deleted', 'missing'].includes(this.actionStatus())
      || this.requiresStatusRefresh();
  }

  get isEditFormLocked(): boolean {
    return ['saving', 'unconfirmed', 'deleted', 'missing'].includes(this.actionStatus())
      || this.requiresStatusRefresh();
  }

  valueFor(label: string): string {
    const snapshot = this.notificationSnapshot();
    if (snapshot) {
      return renderNotificationStatusFields(snapshot).find((field) => field.label === label)?.value ?? '—';
    }
    return this.viewState().fields?.find((field) => field.label === label)?.value ?? '—';
  }

  channelNames(): readonly ('EMAIL' | 'PUSH')[] {
    const value = this.valueFor('Kênh');
    if (value === '—') return [];

    return value
      .split(',')
      .map((channel) => channel.trim())
      .filter((channel): channel is 'EMAIL' | 'PUSH' => channel === 'EMAIL' || channel === 'PUSH');
  }

  beginEdit(): void {
    if (!this.canStartMutation) return;
    this.editTitle.set(this.valueFor('Tiêu đề'));
    this.editContent.set(this.valueFor('Nội dung'));
    this.actionStatus.set('idle');
    this.actionMessage.set('');
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    if (this.isEditFormLocked) return;
    this.isEditing.set(false);
    this.actionStatus.set('idle');
    this.actionMessage.set('');
  }

  updateEditTitle(event: Event): void {
    if (this.isEditFormLocked || !(event.target instanceof HTMLInputElement)) return;
    this.editTitle.set(event.target.value);
    this.clearActionError();
  }

  updateEditContent(event: Event): void {
    if (this.isEditFormLocked || !(event.target instanceof HTMLTextAreaElement)) return;
    this.editContent.set(event.target.value);
    this.clearActionError();
  }

  saveEdit(): void {
    if (!this.isEditing() || this.isActionLocked || this.requiresStatusRefresh()) return;
    const notificationId = this.valueFor('Mã thông báo');
    const title = this.editTitle();
    const content = this.editContent();
    if (!isPositiveSignedInt64NotificationId(notificationId) || !Number.isSafeInteger(Number(notificationId))) {
      this.setActionError('Mã thông báo không thể xử lý an toàn trong trình duyệt.');
      return;
    }
    if (!title.trim() || title.length > 200) {
      this.setActionError('Tiêu đề không được để trống và tối đa 200 ký tự.');
      return;
    }
    if (!content.trim()) {
      this.setActionError('Nội dung không được để trống.');
      return;
    }

    this.pendingMutation = 'update';
    this.actionStatus.set('saving');
    this.actionMessage.set('Đang lưu thay đổi thông báo…');
    this.api.updateNotification(notificationId, { title, content })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (envelope) => {
          this.notificationSnapshot.set(envelope.data);
          this.pendingMutation = null;
          this.isEditing.set(false);
          this.actionStatus.set('success');
          this.actionMessage.set('Đã lưu thay đổi thông báo.');
        },
        error: (error: unknown) => {
          if (isAmbiguousWriteError(error)) {
            this.actionStatus.set('unconfirmed');
            this.actionMessage.set('Chưa xác định được thay đổi đã lưu hay chưa. Tải lại trạng thái trước khi thao tác tiếp.');
            return;
          }
          this.pendingMutation = null;
          if (error instanceof HttpErrorResponse && error.status === 404) {
            this.actionStatus.set('missing');
            this.actionMessage.set(updateErrorMessage(error));
            return;
          }
          if (error instanceof HttpErrorResponse && error.status === 422) {
            this.requiresStatusRefresh.set(true);
          }
          this.setActionError(updateErrorMessage(error));
        },
      });
  }

  openDeleteConfirmation(): void {
    if (!this.canStartMutation) return;
    this.deleteAcknowledged.set(false);
    this.deleteConfirmationOpen.set(true);
    this.actionStatus.set('idle');
    this.actionMessage.set('');
  }

  closeDeleteConfirmation(): void {
    if (this.isActionLocked) return;
    this.deleteConfirmationOpen.set(false);
    this.deleteAcknowledged.set(false);
  }

  acknowledgeDelete(event: Event): void {
    if (this.isActionLocked || !(event.target instanceof HTMLInputElement)) return;
    this.deleteAcknowledged.set(event.target.checked);
  }

  confirmDelete(): void {
    if (!this.deleteConfirmationOpen() || !this.deleteAcknowledged() || this.isActionLocked
      || this.requiresStatusRefresh()) return;
    const notificationId = this.valueFor('Mã thông báo');
    if (!isPositiveSignedInt64NotificationId(notificationId) || !Number.isSafeInteger(Number(notificationId))) {
      this.setActionError('Mã thông báo không thể xử lý an toàn trong trình duyệt.');
      return;
    }

    this.pendingMutation = 'delete';
    this.actionStatus.set('saving');
    this.actionMessage.set('Đang xóa thông báo…');
    this.api.deleteNotification(notificationId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.pendingMutation = null;
          this.deleteConfirmationOpen.set(false);
          this.actionStatus.set('deleted');
          this.actionMessage.set('Thông báo đã được xóa khỏi hệ thống.');
        },
        error: (error: unknown) => {
          this.deleteConfirmationOpen.set(false);
          this.deleteAcknowledged.set(false);
          if (isAmbiguousWriteError(error)) {
            this.actionStatus.set('unconfirmed');
            this.actionMessage.set('Chưa xác định được thông báo đã xóa hay chưa. Tải lại trạng thái trước khi thao tác tiếp.');
            return;
          }
          this.pendingMutation = null;
          if (error instanceof HttpErrorResponse && error.status === 404) {
            this.actionStatus.set('missing');
            this.actionMessage.set(deleteErrorMessage(error));
            return;
          }
          if (error instanceof HttpErrorResponse && error.status === 422) {
            this.requiresStatusRefresh.set(true);
          }
          this.setActionError(deleteErrorMessage(error));
        },
      });
  }

  reconcileMutation(): void {
    if (this.actionStatus() !== 'unconfirmed' && !this.requiresStatusRefresh()) return;
    const notificationId = this.valueFor('Mã thông báo');
    if (!isPositiveSignedInt64NotificationId(notificationId) || !Number.isSafeInteger(Number(notificationId))) return;
    const pendingMutation = this.pendingMutation;
    this.actionStatus.set('saving');
    this.actionMessage.set('Đang tải lại trạng thái thông báo…');
    this.api.getStatus(notificationId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (envelope) => {
          this.notificationSnapshot.set(envelope.data);
          this.pendingMutation = null;
          this.isEditing.set(false);
          this.deleteConfirmationOpen.set(false);
          this.requiresStatusRefresh.set(false);
          this.actionStatus.set('error');
          this.actionMessage.set('Dữ liệu trạng thái mới nhất đã được tải lại. Hãy kiểm tra trước thao tác tiếp theo.');
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse && error.status === 404) {
            this.pendingMutation = null;
            this.isEditing.set(false);
            this.requiresStatusRefresh.set(false);
            if (pendingMutation === 'delete') {
              this.actionStatus.set('deleted');
              this.actionMessage.set('Đã xác nhận thông báo không còn trong hệ thống sau yêu cầu xóa.');
            } else {
              this.actionStatus.set('missing');
              this.actionMessage.set('Không tìm thấy trạng thái thông báo sau khi cập nhật. Hãy quay lại danh sách.');
            }
            return;
          }
          this.actionStatus.set('unconfirmed');
          this.actionMessage.set('Không thể xác minh trạng thái thông báo. Thao tác ghi vẫn bị khóa; hãy thử tải lại sau.');
        },
      });
  }

  private clearActionError(): void {
    if (this.actionStatus() === 'error' && !this.requiresStatusRefresh()) {
      this.actionStatus.set('idle');
      this.actionMessage.set('');
    }
  }

  private setActionError(message: string): void {
    this.actionStatus.set('error');
    this.actionMessage.set(message);
  }
}

function isPositiveSignedInt64NotificationId(value: string): boolean {
  const match = /^[0-9]+$/.exec(value);
  if (value.length > 19 || match?.[0] !== value) {
    return false;
  }

  const digits = value.replace(/^0+/, '') || '0';
  const max = '9223372036854775807';
  return digits !== '0'
    && (digits.length < max.length || (digits.length === max.length && digits <= max));
}

function isAmbiguousWriteError(error: unknown): boolean {
  return error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500);
}

function updateErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép chỉnh sửa thông báo này.';
    if (error.status === 404) return 'Không tìm thấy thông báo cần chỉnh sửa.';
    if (error.status === 422) {
      return 'Máy chủ từ chối cập nhật: thông báo có thể đã có delivery không còn ở trạng thái QUEUED.';
    }
  }
  return 'Không thể cập nhật thông báo lúc này.';
}

function deleteErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép xóa thông báo này.';
    if (error.status === 404) return 'Thông báo không còn tồn tại.';
    if (error.status === 422) {
      return 'Máy chủ từ chối xóa: cần ít nhất một delivery và tất cả phải còn QUEUED.';
    }
  }
  return 'Không thể xóa thông báo lúc này.';
}
