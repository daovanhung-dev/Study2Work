import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, take } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminDeletedResource, isAdminUserProfile } from '../../admin-api-guards';
import type { AdminUserProfile, AdminUserStatusValue } from '../../admin-api.models';
import { adminDataError } from '../../admin-screen-state';
import { AD05ApiService } from '../data-access/ad05-api.service';
import { AD05_SCREEN } from '../models/ad05-screen.model';

type AD05PageState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly user: AdminUserProfile }
  | { readonly status: 'error'; readonly message: string; readonly invalidRouteId?: boolean };
type PendingAction = { readonly kind: 'status'; readonly status: AdminUserStatusValue } | { readonly kind: 'delete' };
type FeedbackKind = 'success' | 'warning' | 'error';

const LOADING_STATE: AD05PageState = { status: 'loading' };

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad05-page',
  templateUrl: './ad05-page.html',
})
export class AD05Page {
  readonly definition = AD05_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(AD05ApiService);
  readonly userId = signal('');
  readonly isUserIdValid = signal(false);
  readonly savedUser = signal<AdminUserProfile | null>(null);
  readonly pendingAction = signal<PendingAction | null>(null);
  readonly saving = signal(false);
  readonly reconciling = signal(false);
  readonly uncertainMutation = signal(false);
  readonly userUnavailable = signal(false);
  readonly feedback = signal<{ readonly kind: FeedbackKind; readonly message: string } | null>(null);

  readonly pageState = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const userId = params.get('userId');
        this.userId.set(userId ?? '');
        this.savedUser.set(null);
        this.pendingAction.set(null);
        this.saving.set(false);
        this.reconciling.set(false);
        this.uncertainMutation.set(false);
        this.userUnavailable.set(false);
        this.feedback.set(null);

        if (!userId) {
          this.isUserIdValid.set(false);
          return of<AD05PageState>({
            status: 'error',
            message: 'Thiếu mã người dùng trên đường dẫn.',
            invalidRouteId: true,
          });
        }

        if (!isSignedInt64UserId(userId)) {
          this.isUserIdValid.set(false);
          return of<AD05PageState>({
            status: 'error',
            message: 'Mã người dùng không hợp lệ.',
            invalidRouteId: true,
          });
        }

        this.isUserIdValid.set(true);
        return this.api.getUser(userId).pipe(
          map((envelope): AD05PageState => {
            if (envelope.success !== true
              || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
              || !isAdminUserProfile(envelope.data)) {
              return { status: 'error', message: 'Thông tin tài khoản chưa đúng định dạng.' };
            }
            return { status: 'loaded', user: envelope.data };
          }),
          startWith(LOADING_STATE),
          catchError((error: unknown) => of(toPageError(error))),
        );
      }),
    ),
    { initialValue: LOADING_STATE },
  );

  readonly currentUser = computed(() => {
    const state = this.pageState();
    return this.savedUser() ?? (state.status === 'loaded' ? state.user : null);
  });
  readonly canSuspend = computed(() => this.currentUser()?.status === 'ACTIVE'
    && !this.saving() && !this.uncertainMutation() && !this.userUnavailable());
  readonly canActivate = computed(() => this.currentUser()?.status === 'SUSPENDED'
    && !this.saving() && !this.uncertainMutation() && !this.userUnavailable());
  readonly canDelete = computed(() => !!this.currentUser()
    && this.currentUser()?.status !== 'DELETED'
    && !this.saving() && !this.uncertainMutation() && !this.userUnavailable());

  statusLabel(status: string): string {
    switch (status) {
      case 'ACTIVE': return 'Đang hoạt động';
      case 'SUSPENDED': return 'Đã tạm khóa';
      case 'DELETED': return 'Đã đánh dấu xóa';
      default: return 'Trạng thái chưa được hỗ trợ';
    }
  }

  requestStatusChange(status: AdminUserStatusValue): void {
    const allowed = status === 'SUSPENDED' ? this.canSuspend() : this.canActivate();
    if (!allowed) return;
    this.pendingAction.set({ kind: 'status', status });
    this.feedback.set(null);
  }

  requestDeleteConfirmation(): void {
    if (!this.canDelete()) return;
    this.pendingAction.set({ kind: 'delete' });
    this.feedback.set(null);
  }

  cancelConfirmation(): void {
    this.pendingAction.set(null);
  }

  confirmAction(): void {
    const user = this.currentUser();
    const action = this.pendingAction();
    const requestedUserId = this.userId();
    if (!user || !action || this.saving() || this.uncertainMutation()) return;

    this.saving.set(true);
    this.feedback.set(null);
    if (action.kind === 'status') {
      this.api.updateUserStatus(requestedUserId, { status: action.status }).pipe(take(1)).subscribe({
        next: (envelope) => {
          if (this.userId() !== requestedUserId) return;
          if (envelope.success !== true
            || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
            || !isAdminUserProfile(envelope.data)
            || String(envelope.data.id) !== String(user.id)
            || envelope.data.status !== action.status) {
            this.setUncertainFeedback();
            return;
          }
          this.savedUser.set(envelope.data);
          this.pendingAction.set(null);
          this.feedback.set({
            kind: 'success',
            message: action.status === 'SUSPENDED'
              ? 'Đã tạm khóa tài khoản và thu hồi refresh token còn hiệu lực.'
              : 'Đã mở lại tài khoản. Người dùng có thể đăng nhập bằng phiên mới.',
          });
        },
        error: (error: unknown) => {
          if (this.userId() !== requestedUserId) return;
          this.saving.set(false);
          this.pendingAction.set(null);
          this.handleMutationError(error, 'Không thể cập nhật trạng thái tài khoản.');
        },
        complete: () => {
          if (this.userId() === requestedUserId) this.saving.set(false);
        },
      });
      return;
    }

    this.api.deleteUser(requestedUserId).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.userId() !== requestedUserId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_DELETED'
          || !isAdminDeletedResource(envelope.data)
          || String(envelope.data.id) !== String(user.id)) {
          this.setUncertainFeedback();
          return;
        }
        this.savedUser.set({ ...user, status: 'DELETED', updated_at: envelope.data.deleted_at });
        this.pendingAction.set(null);
        this.feedback.set({ kind: 'success', message: 'Đã đánh dấu xóa tài khoản. Dữ liệu liên quan được giữ lại.' });
      },
      error: (error: unknown) => {
        if (this.userId() !== requestedUserId) return;
        this.saving.set(false);
        this.pendingAction.set(null);
        this.handleMutationError(error, 'Không thể đánh dấu xóa tài khoản.');
      },
      complete: () => {
        if (this.userId() === requestedUserId) this.saving.set(false);
      },
    });
  }

  reconcileUser(): void {
    const requestedUserId = this.userId();
    this.reconciling.set(true);
    this.feedback.set(null);
    this.api.getUser(requestedUserId).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.userId() !== requestedUserId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminUserProfile(envelope.data)) {
          this.feedback.set({ kind: 'error', message: 'Không thể đối soát tài khoản. Hãy tải lại trang.' });
          return;
        }
        this.savedUser.set(envelope.data);
        this.uncertainMutation.set(false);
        this.feedback.set({ kind: 'success', message: 'Đã tải lại trạng thái tài khoản từ máy chủ.' });
      },
      error: (error: unknown) => {
        if (this.userId() !== requestedUserId) return;
        this.reconciling.set(false);
        if (error instanceof HttpErrorResponse && error.status === 404) {
          this.userUnavailable.set(true);
          this.uncertainMutation.set(false);
          this.feedback.set({ kind: 'warning', message: 'Tài khoản không còn trong hệ thống. Không thể gửi lại thao tác.' });
          return;
        }
        this.feedback.set({ kind: 'error', message: 'Không thể đối soát. Giữ thao tác ở trạng thái khóa và thử tải lại.' });
      },
      complete: () => {
        if (this.userId() === requestedUserId) this.reconciling.set(false);
      },
    });
  }

  private setUncertainFeedback(): void {
    this.uncertainMutation.set(true);
    this.pendingAction.set(null);
    this.feedback.set({
      kind: 'warning',
      message: 'Phản hồi chưa đủ tin cậy để xác nhận kết quả. Tải lại dữ liệu trước khi gửi thao tác khác.',
    });
  }

  private handleMutationError(error: unknown, fallback: string): void {
    const status = error instanceof HttpErrorResponse ? error.status : 0;
    if (status === 0 || status >= 500) {
      this.uncertainMutation.set(true);
      this.feedback.set({
        kind: 'warning',
        message: 'Chưa xác định được máy chủ đã ghi thay đổi hay chưa. Tải lại dữ liệu trước khi thử lại.',
      });
      return;
    }
    if (status === 422) {
      this.feedback.set({ kind: 'error', message: 'Trạng thái hiện tại không thể đổi qua thao tác này.' });
      return;
    }
    const state = adminDataError(error);
    this.feedback.set({
      kind: 'error',
      message: state.status === 'error' && state.message ? state.message : fallback,
    });
  }
}

function isSignedInt64UserId(value: string): boolean {
  const match = /^[+-]?[0-9]+$/.exec(value);
  if (value.length > 20 || match?.[0] !== value) return false;
  const negative = value.startsWith('-');
  const digits = value.replace(/^[+-]/, '').replace(/^0+/, '') || '0';
  const maxMagnitude = negative ? '9223372036854775808' : '9223372036854775807';
  return digits.length < maxMagnitude.length
    || (digits.length === maxMagnitude.length && digits <= maxMagnitude);
}

function toPageError(error: unknown): AD05PageState {
  const state = adminDataError(error);
  return {
    status: 'error',
    message: state.status === 'error' && state.message
      ? state.message
      : 'Không thể tải hồ sơ lúc này.',
  };
}
