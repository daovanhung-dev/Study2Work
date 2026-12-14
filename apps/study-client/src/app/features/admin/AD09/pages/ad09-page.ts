import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, take } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminCourseDetailPage, isAdminDeletedResource } from '../../admin-api-guards';
import type { AdminCourse, AdminCourseStatusValue } from '../../admin-api.models';
import { adminDataError, isSignedInt64RouteId } from '../../admin-screen-state';
import { AD09ApiService } from '../data-access/ad09-api.service';
import { AD09_SCREEN } from '../models/ad09-screen.model';

type AD09PageState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly course: AdminCourse }
  | { readonly status: 'error'; readonly message: string };
type FeedbackKind = 'success' | 'warning' | 'error';

const LOADING_STATE: AD09PageState = { status: 'loading' };
const COURSE_STATUSES: readonly AdminCourseStatusValue[] = ['DRAFT', 'PUBLISHED', 'SUSPENDED'];

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad09-page',
  styles: [':host { display: block; } :host main.course-actions { gap: 24px; }'],
  templateUrl: './ad09-page.html',
})
export class AD09Page {
  readonly definition = AD09_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(AD09ApiService);
  readonly courseId = signal('');
  readonly isCourseIdValid = signal(false);
  readonly savedCourse = signal<AdminCourse | null>(null);
  readonly selectedStatus = signal<AdminCourseStatusValue>('DRAFT');
  readonly pendingStatus = signal<AdminCourseStatusValue | null>(null);
  readonly confirmDelete = signal(false);
  readonly saving = signal(false);
  readonly reconciling = signal(false);
  readonly uncertainMutation = signal(false);
  readonly resourceUnavailable = signal(false);
  readonly feedback = signal<{ readonly kind: FeedbackKind; readonly message: string } | null>(null);
  readonly statusChoices = COURSE_STATUSES;

  readonly pageState = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const courseId = params.get('courseId');
        this.courseId.set(courseId ?? '');
        this.savedCourse.set(null);
        this.pendingStatus.set(null);
        this.confirmDelete.set(false);
        this.saving.set(false);
        this.reconciling.set(false);
        this.uncertainMutation.set(false);
        this.resourceUnavailable.set(false);
        this.feedback.set(null);

        if (!courseId) {
          this.isCourseIdValid.set(false);
          return of<AD09PageState>({ status: 'error', message: 'Thiếu mã khóa học trên đường dẫn.' });
        }

        if (!isSignedInt64RouteId(courseId)) {
          this.isCourseIdValid.set(false);
          return of<AD09PageState>({ status: 'error', message: 'Mã khóa học không hợp lệ.' });
        }

        this.isCourseIdValid.set(true);
        return this.api.getCourse(courseId).pipe(
          map((envelope): AD09PageState => {
            if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
              return { status: 'error', message: 'Dữ liệu khóa học chưa đúng định dạng.' };
            }
            const page = envelope.data;
            if (!isAdminCourseDetailPage(page)) {
              return { status: 'error', message: 'Không tìm thấy khóa học theo mã đã chọn.' };
            }
            this.selectedStatus.set(isSupportedStatus(page.items[0].status) ? page.items[0].status : 'DRAFT');
            return { status: 'loaded', course: page.items[0] };
          }),
          startWith(LOADING_STATE),
          catchError((error: unknown) => of(toPageError(error))),
        );
      }),
    ),
    { initialValue: LOADING_STATE },
  );

  readonly currentCourse = computed(() => {
    const state = this.pageState();
    return this.savedCourse() ?? (state.status === 'loaded' ? state.course : null);
  });
  readonly isDeleted = computed(() => this.currentCourse()?.status === 'DELETED' || this.resourceUnavailable());
  readonly canChangeStatus = computed(() => {
    const course = this.currentCourse();
    return !!course
      && COURSE_STATUSES.includes(course.status as AdminCourseStatusValue)
      && this.statusChoices.includes(this.selectedStatus())
      && this.selectedStatus() !== course.status
      && !this.saving()
      && !this.uncertainMutation()
      && !this.resourceUnavailable();
  });
  readonly canDelete = computed(() => !!this.currentCourse()
    && !this.isDeleted()
    && !this.saving()
    && !this.uncertainMutation());

  setSelectedStatus(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    if (COURSE_STATUSES.includes(target.value as AdminCourseStatusValue)) {
      this.selectedStatus.set(target.value as AdminCourseStatusValue);
      this.pendingStatus.set(null);
      this.feedback.set(null);
    }
  }

  requestStatusConfirmation(): void {
    if (!this.canChangeStatus()) return;
    this.pendingStatus.set(this.selectedStatus());
    this.confirmDelete.set(false);
    this.feedback.set(null);
  }

  cancelConfirmation(): void {
    this.pendingStatus.set(null);
    this.confirmDelete.set(false);
  }

  requestDeleteConfirmation(): void {
    if (!this.canDelete()) return;
    this.pendingStatus.set(null);
    this.confirmDelete.set(true);
    this.feedback.set(null);
  }

  confirmStatusChange(): void {
    const course = this.currentCourse();
    const status = this.pendingStatus();
    const requestedCourseId = this.courseId();
    if (!course || !status || !this.canChangeStatus()) return;

    this.saving.set(true);
    this.feedback.set(null);
    this.api.updateCourseStatus(requestedCourseId, { status }).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.courseId() !== requestedCourseId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminCourseDetailPage(envelope.data)
          || String(envelope.data.items[0].id) !== String(course.id)
          || envelope.data.items[0].status !== status) {
          this.setUncertainFeedback();
          return;
        }
        this.savedCourse.set(envelope.data.items[0]);
        this.selectedStatus.set(status);
        this.pendingStatus.set(null);
        this.feedback.set({ kind: 'success', message: `Đã cập nhật trạng thái khóa học thành ${status}.` });
      },
      error: (error: unknown) => {
        if (this.courseId() !== requestedCourseId) return;
        this.saving.set(false);
        this.pendingStatus.set(null);
        this.handleMutationError(error, 'Không thể cập nhật trạng thái khóa học.');
      },
      complete: () => {
        if (this.courseId() === requestedCourseId) this.saving.set(false);
      },
    });
  }

  confirmCourseDelete(): void {
    const course = this.currentCourse();
    const requestedCourseId = this.courseId();
    if (!course || !this.confirmDelete() || !this.canDelete()) return;

    this.saving.set(true);
    this.feedback.set(null);
    this.api.deleteCourse(requestedCourseId).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.courseId() !== requestedCourseId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_DELETED'
          || !isAdminDeletedResource(envelope.data)
          || String(envelope.data.id) !== String(course.id)) {
          this.setUncertainFeedback();
          return;
        }
        this.savedCourse.set({ ...course, status: 'DELETED' });
        this.confirmDelete.set(false);
        this.feedback.set({ kind: 'success', message: 'Đã đánh dấu xóa khóa học. Dữ liệu liên kết không bị xóa.' });
      },
      error: (error: unknown) => {
        if (this.courseId() !== requestedCourseId) return;
        this.saving.set(false);
        this.confirmDelete.set(false);
        if (error instanceof HttpErrorResponse && error.status === 422) {
          this.feedback.set({
            kind: 'error',
            message: 'Không thể xóa khóa học đang có học viên đăng ký hoặc nội dung học tập.',
          });
          return;
        }
        this.handleMutationError(error, 'Không thể đánh dấu xóa khóa học.');
      },
      complete: () => {
        if (this.courseId() === requestedCourseId) this.saving.set(false);
      },
    });
  }

  reconcileCourse(): void {
    const requestedCourseId = this.courseId();
    this.reconciling.set(true);
    this.feedback.set(null);
    this.api.getCourse(requestedCourseId).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.courseId() !== requestedCourseId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminCourseDetailPage(envelope.data)) {
          this.feedback.set({ kind: 'error', message: 'Không thể đối soát trạng thái khóa học. Hãy tải lại trang.' });
          return;
        }
        const course = envelope.data.items[0];
        this.savedCourse.set(course);
        this.selectedStatus.set(isSupportedStatus(course.status) ? course.status : 'DRAFT');
        this.uncertainMutation.set(false);
        this.feedback.set({ kind: 'success', message: 'Đã tải lại trạng thái khóa học từ máy chủ.' });
      },
      error: (error: unknown) => {
        if (this.courseId() !== requestedCourseId) return;
        this.reconciling.set(false);
        if (error instanceof HttpErrorResponse && error.status === 404) {
          this.resourceUnavailable.set(true);
          this.uncertainMutation.set(false);
          this.feedback.set({ kind: 'warning', message: 'Khóa học không còn trong hệ thống. Không thể gửi lại thao tác.' });
          return;
        }
        this.feedback.set({ kind: 'error', message: 'Không thể đối soát. Giữ thao tác ở trạng thái khóa và thử tải lại.' });
      },
      complete: () => {
        if (this.courseId() === requestedCourseId) this.reconciling.set(false);
      },
    });
  }

  private setUncertainFeedback(): void {
    this.uncertainMutation.set(true);
    this.pendingStatus.set(null);
    this.confirmDelete.set(false);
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
    const state = adminDataError(error);
    this.feedback.set({
      kind: 'error',
      message: state.status === 'error' && state.message ? state.message : fallback,
    });
  }
}

function isSupportedStatus(value: string): value is AdminCourseStatusValue {
  return COURSE_STATUSES.includes(value as AdminCourseStatusValue);
}

function toPageError(error: unknown): AD09PageState {
  const state = adminDataError(error);
  return {
    status: 'error',
    message: state.status === 'error' && state.message
      ? state.message
      : 'Không thể tải dữ liệu lúc này.',
  };
}
