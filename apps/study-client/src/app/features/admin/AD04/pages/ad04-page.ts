import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, take } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminUserProfile } from '../../admin-api-guards';
import type { AdminUserProfile, AdminUserUpdateRequest } from '../../admin-api.models';
import { adminDataError } from '../../admin-screen-state';
import { AD04ApiService } from '../data-access/ad04-api.service';
import { AD04_SCREEN } from '../models/ad04-screen.model';

interface UserDraft {
  readonly fullName: string;
  readonly phone: string;
  readonly avatarUrl: string;
}

type AD04PageState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly user: AdminUserProfile }
  | { readonly status: 'error'; readonly message: string; readonly invalidRouteId?: boolean };
type FeedbackKind = 'success' | 'warning' | 'error';

const LOADING_STATE: AD04PageState = { status: 'loading' };

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad04-page',
  templateUrl: './ad04-page.html',
})
export class AD04Page {
  readonly definition = AD04_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(AD04ApiService);
  readonly userId = signal('');
  readonly isUserIdValid = signal(false);
  readonly draft = signal<UserDraft | null>(null);
  readonly savedUser = signal<AdminUserProfile | null>(null);
  readonly saving = signal(false);
  readonly reconciling = signal(false);
  readonly uncertainSave = signal(false);
  readonly userUnavailable = signal(false);
  readonly feedback = signal<{ readonly kind: FeedbackKind; readonly message: string } | null>(null);

  readonly pageState = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const userId = params.get('userId');
        this.userId.set(userId ?? '');
        this.draft.set(null);
        this.savedUser.set(null);
        this.saving.set(false);
        this.reconciling.set(false);
        this.uncertainSave.set(false);
        this.userUnavailable.set(false);
        this.feedback.set(null);

        if (!userId) {
          this.isUserIdValid.set(false);
          return of<AD04PageState>({ status: 'error', message: 'Thiếu mã người dùng trên đường dẫn.', invalidRouteId: true });
        }

        if (!isSignedInt64UserId(userId)) {
          this.isUserIdValid.set(false);
          return of<AD04PageState>({ status: 'error', message: 'Mã người dùng không hợp lệ.', invalidRouteId: true });
        }

        this.isUserIdValid.set(true);
        return this.api.getUser(userId).pipe(
          map((envelope): AD04PageState => {
            if (envelope.success !== true
              || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
              || !isAdminUserProfile(envelope.data)) {
              return { status: 'error', message: 'Thông tin hồ sơ chưa đúng định dạng.' };
            }
            this.draft.set(toDraft(envelope.data));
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
  readonly isDirty = computed(() => {
    const user = this.currentUser();
    const draft = this.draft();
    if (!user || !draft) return false;
    return draft.fullName !== user.full_name
      || draft.phone !== (user.phone ?? '')
      || draft.avatarUrl !== (user.avatar_url ?? '');
  });
  readonly canSave = computed(() => {
    const draft = this.draft();
    return !!draft
      && !!this.currentUser()
      && this.isDirty()
      && draft.fullName.trim().length > 0
      && draft.fullName.trim().length <= 150
      && draft.phone.trim().length <= 20
      && !this.saving()
      && !this.reconciling()
      && !this.uncertainSave()
      && !this.userUnavailable();
  });

  updateDraft(field: keyof UserDraft, event: Event): void {
    const target = event.target;
    const current = this.draft();
    if (!current || !(target instanceof HTMLInputElement)) return;
    this.draft.set({ ...current, [field]: target.value });
    this.feedback.set(null);
  }

  saveUser(event: Event): void {
    event.preventDefault();
    if (!this.canSave()) {
      this.feedback.set({ kind: 'error', message: 'Kiểm tra họ tên và số điện thoại trước khi lưu.' });
      return;
    }
    const user = this.currentUser();
    const draft = this.draft();
    const requestedUserId = this.userId();
    if (!user || !draft) return;

    const body: AdminUserUpdateRequest = {
      full_name: draft.fullName.trim(),
      phone: draft.phone.trim() || null,
      avatar_url: draft.avatarUrl.trim() || null,
      role: user.role as AdminUserUpdateRequest['role'],
    };
    this.saving.set(true);
    this.feedback.set(null);
    this.api.updateUser(requestedUserId, body).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.userId() !== requestedUserId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminUserProfile(envelope.data)
          || String(envelope.data.id) !== String(user.id)
          || !matchesUpdate(envelope.data, body)) {
          this.uncertainSave.set(true);
          this.feedback.set({ kind: 'warning', message: 'Phản hồi chưa đủ tin cậy để xác nhận. Tải lại hồ sơ trước khi lưu lần nữa.' });
          return;
        }
        this.savedUser.set(envelope.data);
        this.draft.set(toDraft(envelope.data));
        this.feedback.set({ kind: 'success', message: 'Đã lưu thông tin hồ sơ.' });
      },
      error: (error: unknown) => {
        if (this.userId() !== requestedUserId) return;
        this.saving.set(false);
        const status = error instanceof HttpErrorResponse ? error.status : 0;
        if (status === 0 || status >= 500) {
          this.uncertainSave.set(true);
          this.feedback.set({ kind: 'warning', message: 'Chưa xác định được máy chủ đã ghi thay đổi hay chưa. Tải lại hồ sơ trước khi lưu lần nữa.' });
          return;
        }
        this.feedback.set({
          kind: 'error',
          message: status === 422
            ? 'Họ tên hoặc số điện thoại không hợp lệ. Bản nháp vẫn được giữ.'
            : mutationErrorMessage(error, 'Không thể lưu thông tin hồ sơ.'),
        });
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
          this.feedback.set({ kind: 'error', message: 'Không thể đối soát hồ sơ. Hãy tải lại trang.' });
          return;
        }
        this.savedUser.set(envelope.data);
        this.draft.set(toDraft(envelope.data));
        this.uncertainSave.set(false);
        this.feedback.set({ kind: 'success', message: 'Đã tải lại hồ sơ từ máy chủ.' });
      },
      error: (error: unknown) => {
        if (this.userId() !== requestedUserId) return;
        this.reconciling.set(false);
        if (error instanceof HttpErrorResponse && error.status === 404) {
          this.userUnavailable.set(true);
          this.uncertainSave.set(false);
          this.feedback.set({ kind: 'warning', message: 'Hồ sơ không còn tồn tại. Không thể gửi lại thay đổi.' });
          return;
        }
        this.feedback.set({ kind: 'error', message: 'Không thể đối soát. Giữ bản nháp và thử tải lại.' });
      },
      complete: () => {
        if (this.userId() === requestedUserId) this.reconciling.set(false);
      },
    });
  }
}

function toDraft(user: AdminUserProfile): UserDraft {
  return {
    fullName: user.full_name,
    phone: user.phone ?? '',
    avatarUrl: user.avatar_url ?? '',
  };
}

function matchesUpdate(user: AdminUserProfile, body: AdminUserUpdateRequest): boolean {
  return user.full_name === body.full_name
    && user.phone === body.phone
    && user.avatar_url === body.avatar_url
    && user.role === body.role;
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

function mutationErrorMessage(error: unknown, fallback: string): string {
  const state = adminDataError(error);
  return state.status === 'error' && state.message ? state.message : fallback;
}

function toPageError(error: unknown): AD04PageState {
  const state = adminDataError(error);
  return {
    status: 'error',
    message: state.status === 'error' && state.message
      ? state.message
      : 'Không thể tải hồ sơ lúc này.',
  };
}
