import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { distinctUntilChanged, map } from 'rxjs';

import { AdminSessionError } from '../../../../core/auth/admin-session.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD18ApiService } from '../data-access/ad18-api.service';
import { isAD18DeleteEnvelope, isAD18QuizEnvelope } from '../data-access/ad18-api-boundary';
import { AD18_SCREEN } from '../models/ad18-screen.model';

type QuizDetailState =
  | { readonly status: 'loading' }
  | { readonly status: 'error'; readonly message: string }
  | { readonly status: 'loaded'; readonly quiz: { readonly title: string; readonly courseId: number; readonly questionCount: number } };

type DeleteStatus = 'idle' | 'deleting' | 'deleted' | 'error' | 'unconfirmed';

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad18-page',
  styleUrl: './ad18-page.css',
  templateUrl: './ad18-page.html',
})
export class AD18Page {
  readonly definition = AD18_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly api = inject(AD18ApiService);
  readonly quizId = signal(this.route.snapshot.paramMap.get('quizId') ?? '—');
  readonly isQuizIdValid = computed(() => isPositiveSignedInt64(this.quizId()));
  readonly isQuizIdSafe = computed(() => this.isQuizIdValid()
    && Number.isSafeInteger(Number(this.quizId())));
  readonly detailState = signal<QuizDetailState>({ status: 'loading' });
  readonly quizPreview = computed(() => {
    const state = this.detailState();
    return state.status === 'loaded' ? state.quiz : null;
  });
  readonly detailMessage = computed(() => {
    const state = this.detailState();
    return state.status === 'error' ? state.message : '';
  });
  readonly deleteStatus = signal<DeleteStatus>('idle');
  readonly deleteConfirmed = signal(false);
  readonly actionMessage = signal('');

  get canDeleteQuiz(): boolean {
    return this.detailState().status === 'loaded'
      && this.isQuizIdSafe()
      && this.deleteConfirmed()
      && (this.deleteStatus() === 'idle' || this.deleteStatus() === 'error');
  }

  constructor() {
    this.route.paramMap
      .pipe(
        map((params) => params.get('quizId') ?? '—'),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((quizId) => {
        this.quizId.set(quizId);
        this.deleteConfirmed.set(false);
        this.deleteStatus.set('idle');
        this.actionMessage.set('');
        this.loadQuiz(quizId);
      });
  }

  setDeleteConfirmation(confirmed: boolean): void {
    if (this.deleteStatus() === 'deleting' || this.deleteStatus() === 'deleted'
      || this.deleteStatus() === 'unconfirmed') {
      return;
    }
    this.deleteConfirmed.set(confirmed);
  }

  deleteQuiz(): void {
    if (!this.canDeleteQuiz) return;
    const quizId = this.quizId();
    this.deleteConfirmed.set(false);
    this.deleteStatus.set('deleting');
    this.actionMessage.set('Đang gửi yêu cầu xóa bài kiểm tra…');
    this.api.deleteQuiz(quizId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (isAD18DeleteEnvelope(response, quizId)) {
            this.deleteStatus.set('deleted');
            this.actionMessage.set('Đã xóa bài kiểm tra. Lượt làm và câu trả lời được giữ lại nếu Quiz có lịch sử.');
            return;
          }
          this.markDeleteUnconfirmed();
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse && error.status === 404) {
            this.markDeleted();
            return;
          }
          if (error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500)) {
            this.markDeleteUnconfirmed();
            return;
          }
          this.deleteStatus.set('error');
          this.actionMessage.set(deleteErrorMessage(error));
        },
      });
  }

  reconcileDelete(): void {
    if (this.deleteStatus() !== 'unconfirmed') return;
    this.loadQuiz(this.quizId(), true);
  }

  private loadQuiz(quizId: string, reconcileDelete = false): void {
    if (!isPositiveSignedInt64(quizId)) {
      this.detailState.set({ status: 'error', message: 'Mã Quiz không hợp lệ. Không có thao tác nào được thực hiện.' });
      return;
    }
    if (!Number.isSafeInteger(Number(quizId))) {
      this.detailState.set({ status: 'error', message: 'Mã Quiz vượt khả năng biểu diễn an toàn của trình duyệt. Thao tác đã bị khóa.' });
      return;
    }

    this.detailState.set({ status: 'loading' });
    this.api.getQuiz(quizId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (!isAD18QuizEnvelope(response, quizId)) {
            this.detailState.set({ status: 'error', message: 'Study Server trả về dữ liệu Quiz không hợp lệ.' });
            if (reconcileDelete) this.markDeleteUnconfirmed();
            return;
          }
          this.detailState.set({
            status: 'loaded',
            quiz: {
              title: response.data.title,
              courseId: response.data.course_id,
              questionCount: response.data.questions.length,
            },
          });
          if (reconcileDelete) {
            this.deleteStatus.set('error');
            this.actionMessage.set('Quiz vẫn còn tồn tại. Hãy xem lại thông tin và xác nhận lại trước khi gửi yêu cầu mới.');
          }
        },
        error: (error: unknown) => {
          if (reconcileDelete && error instanceof HttpErrorResponse && error.status === 404) {
            this.markDeleted();
            return;
          }
          this.detailState.set({ status: 'error', message: detailErrorMessage(error) });
          if (reconcileDelete) this.markDeleteUnconfirmed();
        },
      });
  }

  private markDeleteUnconfirmed(): void {
    this.deleteStatus.set('unconfirmed');
    this.actionMessage.set('Máy chủ chưa xác nhận yêu cầu xóa. Kiểm tra lại Quiz trước khi quyết định gửi yêu cầu khác.');
  }

  private markDeleted(): void {
    this.deleteStatus.set('deleted');
    this.actionMessage.set('Quiz không còn tồn tại; yêu cầu xóa đã được đối soát.');
  }
}

function detailErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép xem bài kiểm tra này.';
    if (error.status === 404) return 'Không tìm thấy bài kiểm tra hoặc bài kiểm tra đã bị xóa.';
  }
  return 'Không thể tải dữ liệu bài kiểm tra lúc này.';
}

function deleteErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép xóa bài kiểm tra này.';
    if (error.status === 422) return 'Mã bài kiểm tra chưa hợp lệ. Hãy tải lại thông tin trước khi thử lại.';
  }
  return 'Không thể xóa bài kiểm tra lúc này. Hãy tải lại dữ liệu và thử lại.';
}

function isPositiveSignedInt64(value: string): boolean {
  const match = /^[0-9]+$/.exec(value);
  if (match?.[0] !== value || value.length > 19 || !/[1-9]/.test(value)) return false;
  const max = '9223372036854775807';
  return value.length < max.length || (value.length === max.length && value <= max);
}
