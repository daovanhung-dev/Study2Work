import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, take } from 'rxjs';

import { AdminSessionError } from '../../../../core/auth/admin-session.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminLesson, isAdminLessonDeleteResult } from '../../admin-api-guards';
import type {
  AdminLesson,
  AdminLessonStatusValue,
  AdminLessonUpdateRequest,
} from '../../admin-api.models';
import { isSignedInt64RouteId } from '../../admin-screen-state';
import { AD14ApiService } from '../data-access/ad14-api.service';
import { AD14_SCREEN } from '../models/ad14-screen.model';

type AD14PageState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly lesson: AdminLesson }
  | { readonly status: 'error'; readonly message: string };

interface LessonDraft {
  readonly title: string;
  readonly content: string;
  readonly videoUrl: string;
  readonly order: string;
}

type MutationAction = 'update' | 'status' | 'delete';
type FeedbackKind = 'success' | 'warning' | 'error';

const LOADING_STATE: AD14PageState = { status: 'loading' };
const LESSON_STATUSES: readonly AdminLessonStatusValue[] = ['DRAFT', 'PUBLISHED', 'SUSPENDED'];

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad14-page',
  templateUrl: './ad14-page.html',
})
export class AD14Page {
  readonly definition = AD14_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(AD14ApiService);
  readonly lessonId = signal('');
  readonly lessonDraft = signal<LessonDraft | null>(null);
  readonly statusTarget = signal('');
  readonly isSaving = signal(false);
  readonly isChangingStatus = signal(false);
  readonly isDeleting = signal(false);
  readonly isReloading = signal(false);
  readonly isReconciling = signal(false);
  readonly isDeleteConfirmOpen = signal(false);
  readonly isDeleted = signal(false);
  readonly pendingMutation = signal<MutationAction | null>(null);
  readonly pendingUpdate = signal<AdminLessonUpdateRequest | null>(null);
  readonly pendingStatusTarget = signal<AdminLessonStatusValue | null>(null);
  readonly remoteError = signal('');
  readonly mutationFeedback = signal<{ readonly kind: FeedbackKind; readonly message: string } | null>(null);
  private readonly serverLesson = signal<AdminLesson | null>(null);

  private readonly routeState = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const lessonId = params.get('lessonId');
        this.lessonId.set(lessonId ?? '');
        this.serverLesson.set(null);
        this.lessonDraft.set(null);
        this.remoteError.set('');
        this.pendingMutation.set(null);
        this.pendingUpdate.set(null);
        this.pendingStatusTarget.set(null);
        this.isDeleted.set(false);
        this.isDeleteConfirmOpen.set(false);

        if (!lessonId) {
          return of<AD14PageState>({ status: 'error', message: 'Thiếu mã bài học trên đường dẫn.' });
        }
        if (!isSignedInt64RouteId(lessonId)) {
          return of<AD14PageState>({ status: 'error', message: 'Mã bài học không hợp lệ.' });
        }

        return this.api.getLesson(lessonId).pipe(
          map((envelope): AD14PageState => {
            if (
              envelope.success !== true
              || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
              || !isAdminLesson(envelope.data)
            ) {
              return { status: 'error', message: 'Dữ liệu bài học chưa đúng định dạng.' };
            }
            this.serverLesson.set(envelope.data);
            this.lessonDraft.set(toLessonDraft(envelope.data));
            this.statusTarget.set(isLessonStatus(envelope.data.status) ? envelope.data.status : '');
            return { status: 'loaded', lesson: envelope.data };
          }),
          startWith(LOADING_STATE),
          catchError((error: unknown) => of(toPageError(error))),
        );
      }),
    ),
    { initialValue: LOADING_STATE },
  );

  readonly pageState = computed<AD14PageState>(() => {
    const remoteError = this.remoteError();
    if (remoteError) return { status: 'error', message: remoteError };
    const lesson = this.serverLesson();
    if (lesson) return { status: 'loaded', lesson };
    return this.routeState();
  });
  readonly loadedLesson = computed(() => {
    const state = this.pageState();
    return state.status === 'loaded' ? state.lesson : null;
  });
  readonly errorMessage = computed(() => {
    const state = this.pageState();
    return state.status === 'error' ? state.message : null;
  });
  readonly isLoading = computed(() => this.pageState().status === 'loading');
  readonly isEditable = computed(() => {
    const lesson = this.loadedLesson();
    const routeId = Number(this.lessonId());
    return !!lesson
      && Number.isSafeInteger(lesson.id)
      && Number.isSafeInteger(routeId)
      && lesson.id > 0
      && lesson.id === routeId;
  });
  readonly isBusy = computed(() => this.isSaving()
    || this.isChangingStatus()
    || this.isDeleting()
    || this.isReloading()
    || this.isReconciling());
  readonly canSave = computed(() => {
    const draft = this.lessonDraft();
    const lesson = this.loadedLesson();
    return !!draft
      && !!lesson
      && this.isEditable()
      && !this.isBusy()
      && this.pendingMutation() === null
      && isValidDraft(draft, lesson)
      && !matchesDraft(lesson, draft);
  });
  readonly canChangeStatus = computed(() => {
    const lesson = this.loadedLesson();
    return !!lesson
      && this.isEditable()
      && !this.isBusy()
      && this.pendingMutation() === null
      && isLessonStatus(this.statusTarget())
      && this.statusTarget() !== lesson.status;
  });
  readonly needsStatusConfirmation = computed(() => this.canChangeStatus());
  readonly canDelete = computed(() => !!this.loadedLesson()
    && this.isEditable()
    && !this.isBusy()
    && this.pendingMutation() === null
    && !this.isDeleted());

  displayCourseId(value: number): string {
    return Number.isSafeInteger(value) ? String(value) : 'Không thể hiển thị chính xác';
  }

  updateDraft(field: keyof LessonDraft, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    this.lessonDraft.update((draft) => draft ? { ...draft, [field]: target.value } : draft);
    this.mutationFeedback.set(null);
  }

  resetDraft(): void {
    const lesson = this.loadedLesson();
    if (!lesson || this.isBusy() || this.pendingMutation()) return;
    this.lessonDraft.set(toLessonDraft(lesson));
    this.mutationFeedback.set(null);
  }

  selectStatus(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) return;
    this.statusTarget.set(isLessonStatus(target.value) ? target.value : '');
    this.mutationFeedback.set(null);
  }

  cancelStatusChange(): void {
    const lesson = this.loadedLesson();
    if (!lesson || this.isBusy()) return;
    this.statusTarget.set(isLessonStatus(lesson.status) ? lesson.status : '');
    this.mutationFeedback.set(null);
  }

  saveLesson(event: Event): void {
    event.preventDefault();
    const draft = this.lessonDraft();
    const lesson = this.loadedLesson();
    if (!draft || !lesson || !this.canSave()) {
      this.mutationFeedback.set({ kind: 'error', message: 'Kiểm tra tiêu đề, nội dung, URL HTTPS và thứ tự trước khi lưu.' });
      return;
    }
    const body = toUpdateRequest(draft);
    const lessonId = this.lessonId();
    this.isSaving.set(true);
    this.mutationFeedback.set(null);
    this.api.updateLesson(lessonId, body).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.isSaving.set(false);
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminLesson(envelope.data)
          || !matchesLessonId(envelope.data, lessonId)
          || !matchesUpdateRequest(envelope.data, body)) {
          this.markUncertain('update', body, null, 'Phản hồi lưu bài học chưa đủ tin cậy. Tải lại để đối soát trước khi gửi lại.');
          return;
        }
        this.acceptLesson(envelope.data);
        this.mutationFeedback.set({ kind: 'success', message: 'Đã lưu thông tin bài học.' });
      },
      error: (error: unknown) => {
        this.isSaving.set(false);
        if (isAmbiguousFailure(error)) {
          this.markUncertain('update', body, null, 'Chưa xác định được thay đổi đã được lưu hay chưa. Tải lại để đối soát trước khi gửi lại.');
          return;
        }
        this.mutationFeedback.set({ kind: 'error', message: mutationErrorMessage(error, 'update') });
      },
    });
  }

  confirmStatusChange(): void {
    const lesson = this.loadedLesson();
    const status = this.statusTarget();
    if (!lesson || !this.canChangeStatus() || !isLessonStatus(status)) return;
    const lessonId = this.lessonId();
    this.isChangingStatus.set(true);
    this.mutationFeedback.set(null);
    this.api.updateStatus(lessonId, { status }).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.isChangingStatus.set(false);
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminLesson(envelope.data)
          || !matchesLessonId(envelope.data, lessonId)
          || envelope.data.status !== status) {
          this.markUncertain('status', null, status, 'Phản hồi đổi trạng thái chưa đủ tin cậy. Tải lại để đối soát trước khi gửi lại.');
          return;
        }
        this.acceptLesson(envelope.data);
        this.mutationFeedback.set({ kind: 'success', message: `Đã chuyển trạng thái bài học sang ${status}.` });
      },
      error: (error: unknown) => {
        this.isChangingStatus.set(false);
        if (isAmbiguousFailure(error)) {
          this.markUncertain('status', null, status, 'Chưa xác định được trạng thái đã đổi hay chưa. Tải lại để đối soát trước khi gửi lại.');
          return;
        }
        this.mutationFeedback.set({ kind: 'error', message: mutationErrorMessage(error, 'status') });
      },
    });
  }

  openDeleteConfirmation(): void {
    if (!this.canDelete()) return;
    this.isDeleteConfirmOpen.set(true);
    this.mutationFeedback.set(null);
  }

  cancelDelete(): void {
    if (this.isBusy()) return;
    this.isDeleteConfirmOpen.set(false);
  }

  confirmDelete(): void {
    if (!this.canDelete() || !this.isDeleteConfirmOpen()) return;
    const lessonId = this.lessonId();
    this.isDeleting.set(true);
    this.mutationFeedback.set(null);
    this.api.deleteLesson(lessonId).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.isDeleting.set(false);
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_DELETED'
          || !isAdminLessonDeleteResult(envelope.data)
          || !matchesDeleteId(envelope.data.id, lessonId)) {
          this.markUncertain('delete', null, null, 'Phản hồi xóa chưa đủ tin cậy. Tải lại để đối soát trước khi thao tác lại.');
          return;
        }
        this.isDeleted.set(true);
        this.isDeleteConfirmOpen.set(false);
        this.pendingMutation.set(null);
        this.mutationFeedback.set({ kind: 'success', message: `Đã xóa mềm bài học lúc ${formatTimestamp(envelope.data.deleted_at)}.` });
      },
      error: (error: unknown) => {
        this.isDeleting.set(false);
        if (isAmbiguousFailure(error)) {
          this.markUncertain('delete', null, null, 'Chưa xác định được bài học đã xóa hay chưa. Tải lại để đối soát trước khi thử lại.');
          return;
        }
        this.isDeleteConfirmOpen.set(false);
        this.mutationFeedback.set({ kind: 'error', message: mutationErrorMessage(error, 'delete') });
      },
    });
  }

  reconcileMutation(): void {
    const action = this.pendingMutation();
    const lessonId = this.lessonId();
    if (!action || this.isBusy()) return;
    this.isReconciling.set(true);
    this.mutationFeedback.set(null);
    this.api.getLesson(lessonId).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.isReconciling.set(false);
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminLesson(envelope.data)
          || !matchesLessonId(envelope.data, lessonId)) {
          this.mutationFeedback.set({ kind: 'error', message: 'Không thể xác minh bài học mới nhất. Các thao tác ghi vẫn đang khóa.' });
          return;
        }
        this.serverLesson.set(envelope.data);
        this.remoteError.set('');
        if (action === 'update') {
          const expected = this.pendingUpdate();
          this.pendingUpdate.set(null);
          this.pendingMutation.set(null);
          if (expected && matchesUpdateRequest(envelope.data, expected)) {
            this.lessonDraft.set(toLessonDraft(envelope.data));
            this.mutationFeedback.set({ kind: 'success', message: 'Đã xác nhận thông tin bài học đã được lưu.' });
          } else {
            this.statusTarget.set(isLessonStatus(envelope.data.status) ? envelope.data.status : '');
            this.mutationFeedback.set({ kind: 'warning', message: 'Đã tải dữ liệu mới nhất. Hãy so sánh các trường trước khi gửi lại thay đổi.' });
          }
          return;
        }
        if (action === 'status') {
          const expected = this.pendingStatusTarget();
          this.pendingStatusTarget.set(null);
          this.pendingMutation.set(null);
          this.statusTarget.set(isLessonStatus(envelope.data.status) ? envelope.data.status : '');
          this.lessonDraft.set(toLessonDraft(envelope.data));
          this.mutationFeedback.set(envelope.data.status === expected
            ? { kind: 'success', message: `Đã xác nhận trạng thái bài học là ${envelope.data.status}.` }
            : { kind: 'warning', message: 'Trạng thái chưa đổi theo yêu cầu. Đã tải dữ liệu mới nhất; hãy chọn và xác nhận lại nếu cần.' });
          return;
        }
        this.pendingMutation.set(null);
        this.isDeleteConfirmOpen.set(false);
        this.lessonDraft.set(toLessonDraft(envelope.data));
        this.statusTarget.set(isLessonStatus(envelope.data.status) ? envelope.data.status : '');
        this.mutationFeedback.set({ kind: 'warning', message: 'Bài học vẫn tồn tại trên máy chủ. Hãy kiểm tra lại dữ liệu rồi xác nhận xóa nếu vẫn cần.' });
      },
      error: (error: unknown) => {
        this.isReconciling.set(false);
        if (action === 'delete' && error instanceof HttpErrorResponse && error.status === 404) {
          this.pendingMutation.set(null);
          this.isDeleted.set(true);
          this.isDeleteConfirmOpen.set(false);
          this.mutationFeedback.set({ kind: 'success', message: 'Đối soát xác nhận bài học đã được xóa mềm.' });
          return;
        }
        if (error instanceof HttpErrorResponse && error.status === 404) {
          this.pendingMutation.set(null);
          this.pendingUpdate.set(null);
          this.pendingStatusTarget.set(null);
          this.remoteError.set('Bài học không còn tồn tại hoặc đã bị xóa. Hãy quay lại danh sách.');
          return;
        }
        this.mutationFeedback.set({ kind: 'error', message: 'Không thể đối soát với Study Server. Các thao tác ghi vẫn đang khóa.' });
      },
    });
  }

  reloadLesson(): void {
    const lessonId = this.lessonId();
    if (!isSignedInt64RouteId(lessonId) || this.isBusy()) return;
    this.isReloading.set(true);
    this.api.getLesson(lessonId).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.isReloading.set(false);
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminLesson(envelope.data)
          || !matchesLessonId(envelope.data, lessonId)) {
          this.mutationFeedback.set({ kind: 'error', message: 'Phản hồi tải lại bài học chưa đúng định dạng.' });
          return;
        }
        this.acceptLesson(envelope.data);
        this.remoteError.set('');
        this.mutationFeedback.set({ kind: 'success', message: 'Đã tải lại dữ liệu bài học.' });
      },
      error: (error: unknown) => {
        this.isReloading.set(false);
        if (error instanceof HttpErrorResponse && error.status === 404) {
          this.remoteError.set('Bài học không còn tồn tại hoặc đã bị xóa. Hãy quay lại danh sách.');
          return;
        }
        this.mutationFeedback.set({ kind: 'error', message: mutationErrorMessage(error, 'reload') });
      },
    });
  }

  private acceptLesson(lesson: AdminLesson): void {
    this.serverLesson.set(lesson);
    this.lessonDraft.set(toLessonDraft(lesson));
    this.statusTarget.set(isLessonStatus(lesson.status) ? lesson.status : '');
    this.remoteError.set('');
  }

  private markUncertain(
    action: MutationAction,
    update: AdminLessonUpdateRequest | null,
    status: AdminLessonStatusValue | null,
    message: string,
  ): void {
    this.pendingMutation.set(action);
    this.pendingUpdate.set(update);
    this.pendingStatusTarget.set(status);
    this.mutationFeedback.set({ kind: 'warning', message });
  }
}

function toLessonDraft(lesson: AdminLesson): LessonDraft {
  return {
    title: lesson.title,
    content: lesson.content ?? '',
    videoUrl: lesson.video_url ?? '',
    order: String(lesson.order),
  };
}

function toUpdateRequest(draft: LessonDraft): AdminLessonUpdateRequest {
  return {
    title: draft.title.trim(),
    content: draft.content.trim() ? draft.content : null,
    video_url: draft.videoUrl.trim() ? draft.videoUrl.trim() : null,
    order: Number(draft.order),
  };
}

function isValidDraft(draft: LessonDraft, lesson: AdminLesson): boolean {
  const title = draft.title.trim();
  const order = Number(draft.order);
  return title.length > 0
    && title.length <= 200
    && (draft.content === (lesson.content ?? '') || draft.content.length <= 200_000)
    && (draft.order === String(lesson.order) || isValidOrder(draft.order))
    && (draft.videoUrl === (lesson.video_url ?? '') || !draft.videoUrl.trim() || isSafeHttpsUrl(draft.videoUrl.trim()))
    && Number.isSafeInteger(order);
}

function isValidOrder(value: string): boolean {
  if (!/^[0-9]+$/.test(value)) return false;
  const order = Number(value);
  return Number.isSafeInteger(order) && order >= 0 && order <= 2_147_483_647;
}

function isSafeHttpsUrl(value: string): boolean {
  if (value.length > 2048) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

function matchesDraft(lesson: AdminLesson, draft: LessonDraft): boolean {
  return lesson.title === draft.title
    && lesson.content === (draft.content.trim() ? draft.content : null)
    && lesson.video_url === (draft.videoUrl.trim() ? draft.videoUrl.trim() : null)
    && lesson.order === Number(draft.order);
}

function matchesUpdateRequest(lesson: AdminLesson, body: AdminLessonUpdateRequest): boolean {
  return lesson.title === body.title
    && lesson.content === body.content
    && lesson.video_url === body.video_url
    && lesson.order === body.order;
}

function matchesLessonId(lesson: AdminLesson, routeId: string): boolean {
  const numericId = Number(routeId);
  return Number.isSafeInteger(numericId) && Number.isSafeInteger(lesson.id) && lesson.id === numericId;
}

function matchesDeleteId(id: number, routeId: string): boolean {
  const numericId = Number(routeId);
  return Number.isSafeInteger(numericId) && Number.isSafeInteger(id) && id === numericId;
}

function isLessonStatus(value: string): value is AdminLessonStatusValue {
  return LESSON_STATUSES.includes(value as AdminLessonStatusValue);
}

function isAmbiguousFailure(error: unknown): boolean {
  return error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500);
}

function mutationErrorMessage(error: unknown, action: MutationAction | 'reload' | 'update'): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép thay đổi bài học này.';
    if (error.status === 404) return 'Không tìm thấy bài học. Hãy tải lại danh sách.';
    if (error.status === 422) {
      if (action === 'delete') return 'Không thể xóa bài học đang có tiến độ học, tài nguyên hoặc tệp tải lên liên kết.';
      if (action === 'reload') return 'Study Server từ chối yêu cầu tải lại.';
      return 'Study Server từ chối dữ liệu. Bản chỉnh sửa vẫn được giữ để bạn kiểm tra.';
    }
    if (error.status === 0) return 'Không thể kết nối Study Server.';
  }
  return action === 'reload' ? 'Không thể tải lại bài học.' : 'Không thể hoàn tất thao tác bài học.';
}

function formatTimestamp(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

function toPageError(error: unknown): AD14PageState {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return { status: 'error', message: 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.' };
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return { status: 'error', message: 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.' };
    if (error.status === 403) return { status: 'error', message: 'Tài khoản không được phép xem dữ liệu này.' };
    if (error.status === 404) return { status: 'error', message: 'Không tìm thấy dữ liệu được yêu cầu.' };
    if (error.status === 0) return { status: 'error', message: 'Không thể kết nối. Hãy thử lại.' };
  }
  return { status: 'error', message: 'Không thể tải dữ liệu lúc này.' };
}
