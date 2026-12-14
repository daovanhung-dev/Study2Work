import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  Subject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap,
  tap,
  Subscription,
} from 'rxjs';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

import { ST13QuizService } from '../data-access/st13-quiz.service';
import { studentApiErrorMessage } from '../../shared/models/student-api-errors';
import type {
  StudentQuiz,
  StudentQuizAttempt,
  StudentQuizQuestion,
  StudentAttemptHistoryItem,
} from '../../shared/models/student-api.models';
import { toSafeStudyId } from '../../shared/models/student-api.models';

@Component({
  imports: [RouterLink],
  selector: 'study-st13-page',
  styleUrls: [
    '../../shared/ui/student-api-page.css',
    '../../shared/ui/student-api-learning.css',
    './st13-page.css',
    './st13-icons.css',
    '../../../../shared/ui/student-static-screen.css',
  ],
  templateUrl: './st13-page.html',
})
export class ST13Page implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly data = inject(ST13QuizService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retryQuiz$ = new Subject<void>();
  readonly quizId = signal(toSafeStudyId(this.route.snapshot.paramMap.get('quizId')));
  readonly loading = signal(true);
  readonly starting = signal(false);
  readonly error = signal<string | null>(null);
  readonly startError = signal<string | null>(null);
  readonly quiz = signal<StudentQuiz | null>(null);
  readonly createdAttemptQuizId = signal<string | null>(null);
  readonly createdAttemptId = signal<string | null>(null);
  readonly startBlockedQuizId = signal<string | null>(null);
  private historySubscription?: Subscription;
  readonly history = signal<StudentAttemptHistoryItem[]>([]);
  readonly historyLoading = signal(false);
  readonly historyError = signal<string | null>(null);
  readonly historyPage = signal(1);
  readonly historyPages = signal(0);

  ngOnInit(): void {
    const quizId$ = this.route.paramMap.pipe(
      map((params) => toSafeStudyId(params.get('quizId'))),
      distinctUntilChanged(),
      tap((quizId) => {
        this.quizId.set(quizId);
        this.startError.set(null);
      }),
    );

    combineLatest([quizId$, this.retryQuiz$.pipe(startWith(undefined))])
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
          this.quiz.set(null);
          this.historySubscription?.unsubscribe();
          this.history.set([]);
          this.historyError.set(null);
          this.historyLoading.set(false);
          this.historyPage.set(1);
          this.historyPages.set(0);
        }),
        switchMap(([quizId]) => this.loadQuiz(quizId)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => this.applyQuizResult(result));
  }

  retryQuiz(): void {
    this.retryQuiz$.next();
  }

  start(): void {
    const quizId = this.quizId();
    if (
      !quizId ||
      this.historyLoading() ||
      !!this.historyError() ||
      !!this.activeAttempt() ||
      this.starting() ||
      !this.quiz() ||
      this.createdAttemptQuizId() === quizId ||
      this.startBlockedQuizId() === quizId
    ) {
      return;
    }

    this.starting.set(true);
    this.startError.set(null);
    // Keep the one-shot mutation alive until its attempt ID can be routed or recovered.
    this.data.start(quizId).subscribe({
      next: (response) => {
        if (!response.success) {
          this.blockStart(quizId);
          return;
        }
        if (response.businessCode !== 'DESIGN_RESOURCE_CREATED') {
          this.blockStart(quizId);
          return;
        }
        if (
          !isStudentQuizAttempt(response.data) ||
          toSafeStudyId(response.data.quiz_id) !== quizId
        ) {
          this.blockStart(quizId);
          return;
        }

        const attemptId = toSafeStudyId(response.data.id);
        if (!attemptId) {
          this.blockStart(quizId);
          return;
        }

        this.createdAttemptQuizId.set(quizId);
        this.createdAttemptId.set(attemptId);
        if (this.destroyRef.destroyed || this.quizId() !== quizId) {
          this.starting.set(false);
          return;
        }
        void this.router
          .navigate(['/student/quizzes', quizId, 'attempts', attemptId])
          .then((navigated) => {
            this.starting.set(false);
            if (!navigated) {
              this.startError.set(
                'Lượt làm đã được tạo. Dùng liên kết bên dưới để tiếp tục lượt làm này.',
              );
            }
          })
          .catch(() => {
            this.starting.set(false);
            this.startError.set(
              'Lượt làm đã được tạo. Dùng liên kết bên dưới để tiếp tục lượt làm này.',
            );
          });
      },
      error: (error: unknown) => {
        if (this.destroyRef.destroyed || this.quizId() !== quizId) {
          this.starting.set(false);
          return;
        }
        if (
          error instanceof HttpErrorResponse &&
          (error.status === 0 || error.status === 409 || error.status >= 500)
        ) {
          this.blockStart(quizId);
          return;
        }
        this.startError.set(studentApiErrorMessage(error));
        this.starting.set(false);
      },
    });
  }

  private loadQuiz(quizId: string | null) {
    if (!quizId) return of({ quizId, response: null, error: null });
    return this.data.quiz(quizId).pipe(
      map((response) => ({ quizId, response, error: null })),
      catchError((error: unknown) => of({ quizId, response: null, error })),
    );
  }

  private blockStart(quizId: string): void {
    this.startBlockedQuizId.set(quizId);
    if (this.destroyRef.destroyed || this.quizId() !== quizId) {
      this.starting.set(false);
      return;
    }
    this.startError.set(
      'Không xác định được lượt làm nào để tiếp tục. Nút bắt đầu đã khóa để tránh tạo lượt trùng.',
    );
    this.starting.set(false);
    this.loadHistory();
  }

  activeAttempt(): StudentAttemptHistoryItem | undefined {
    return this.history().find((item) => item.status === 'IN_PROGRESS');
  }

  loadHistory(page = this.historyPage()): void {
    const quiz = this.quiz();
    const quizId = this.quizId();
    if (!quiz || !quizId || page < 1) return;
    this.historySubscription?.unsubscribe();
    this.historyLoading.set(true);
    this.historyError.set(null);
    this.historySubscription = this.data
      .history(quizId, page)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.quiz() !== quiz) return;
          this.historyLoading.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isHistoryPage(response.data, quizId, page)
          ) {
            this.historyError.set(
              'Chưa thể xác nhận lịch sử lượt làm. Hãy tải lại trước khi bắt đầu.',
            );
            return;
          }
          this.history.set(response.data.items);
          this.historyPage.set(page);
          this.historyPages.set(response.data.pagination.total_pages);
        },
        error: (error) => {
          if (this.quiz() !== quiz) return;
          this.historyLoading.set(false);
          this.historyError.set(studentApiErrorMessage(error));
        },
      });
  }

  private applyQuizResult(result: QuizResult): void {
    this.loading.set(false);
    if (!result.quizId) {
      this.error.set('Không tìm thấy bài kiểm tra này.');
      return;
    }
    if (result.error !== null) {
      this.error.set(studentApiErrorMessage(result.error));
      return;
    }

    const response = result.response;
    if (!response?.success) {
      this.error.set('Chưa thể tải thông tin bài kiểm tra. Vui lòng thử lại.');
      return;
    }
    if (response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
      this.error.set('Chưa thể tải thông tin bài kiểm tra. Vui lòng thử lại.');
      return;
    }
    if (!isStudentQuiz(response.data) || toSafeStudyId(response.data.id) !== result.quizId) {
      this.error.set('Thông tin bài kiểm tra chưa đúng định dạng. Hãy tải lại trang.');
      return;
    }
    this.quiz.set(response.data);
    this.loadHistory(1);
  }
}

function isHistoryPage(
  value: unknown,
  quizId: string,
  page: number,
): value is {
  items: StudentAttemptHistoryItem[];
  pagination: { page: number; size: number; total: number; total_pages: number };
} {
  if (!value || typeof value !== 'object') return false;
  const data = value as {
    items: StudentAttemptHistoryItem[];
    pagination: { page: number; size: number; total: number; total_pages: number };
  };
  if (
    !Array.isArray(data.items) ||
    !data.pagination ||
    data.pagination.page !== page ||
    data.pagination.size !== 20 ||
    !Number.isSafeInteger(data.pagination.total) ||
    data.pagination.total < 0 ||
    data.pagination.total_pages !== Math.ceil(data.pagination.total / 20) ||
    data.items.length > 20
  )
    return false;
  const ids = new Set<string>();
  return data.items.every((item) => {
    if (!item || typeof item !== 'object') return false;
    const id = toSafeStudyId(item.id);
    if (
      !id ||
      ids.has(id) ||
      toSafeStudyId(item.quiz_id) !== quizId ||
      !['IN_PROGRESS', 'SUBMITTED', 'GRADED'].includes(item.status) ||
      typeof item.started_at !== 'string' ||
      !Number.isFinite(Date.parse(item.started_at)) ||
      (item.score !== undefined &&
        item.score !== null &&
        (item.status !== 'GRADED' || typeof item.score !== 'string'))
    )
      return false;
    ids.add(id);
    return true;
  });
}

interface QuizResult {
  quizId: string | null;
  response: ApiEnvelope<StudentQuiz> | null;
  error: unknown | null;
}

function isStudentQuiz(value: unknown): value is StudentQuiz {
  if (typeof value !== 'object' || value === null) return false;
  const quiz = value as Record<string, unknown>;
  const duration = quiz['duration_minutes'];
  return (
    toSafeStudyId(quiz['id']) !== null &&
    toSafeStudyId(quiz['course_id']) !== null &&
    typeof quiz['title'] === 'string' &&
    (duration === null ||
      duration === undefined ||
      (typeof duration === 'number' && Number.isInteger(duration) && duration > 0)) &&
    typeof quiz['passing_score'] === 'string' &&
    Array.isArray(quiz['questions']) &&
    quiz['questions'].every(isStudentQuizQuestion)
  );
}

function isStudentQuizQuestion(value: unknown): value is StudentQuizQuestion {
  if (typeof value !== 'object' || value === null) return false;
  const question = value as Record<string, unknown>;
  return (
    toSafeStudyId(question['id']) !== null &&
    typeof question['text'] === 'string' &&
    (question['type'] === 'SINGLE_CHOICE' ||
      question['type'] === 'MULTIPLE_CHOICE' ||
      question['type'] === 'TRUE_FALSE') &&
    Array.isArray(question['choices']) &&
    question['choices'].every((choice: unknown) => {
      if (typeof choice !== 'object' || choice === null) return false;
      const item = choice as Record<string, unknown>;
      return toSafeStudyId(item['id']) !== null && typeof item['choice_text'] === 'string';
    })
  );
}

function isStudentQuizAttempt(value: unknown): value is StudentQuizAttempt {
  if (typeof value !== 'object' || value === null) return false;
  const attempt = value as Record<string, unknown>;
  return (
    toSafeStudyId(attempt['id']) !== null &&
    toSafeStudyId(attempt['quiz_id']) !== null &&
    attempt['status'] === 'IN_PROGRESS' &&
    typeof attempt['started_at'] === 'string' &&
    Array.isArray(attempt['answers'])
  );
}
