import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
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
} from 'rxjs';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { ST11LessonService } from '../data-access/st11-lesson.service';
import { studentApiErrorMessage } from '../../shared/models/student-api-errors';
import type { StudentLesson, StudentCourseProgress } from '../../shared/models/student-api.models';
import { isStudentCourseProgress } from '../../shared/models/student-course-progress.guard';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import { SowiMarkdownPipe } from '../../../../shared/sowi-assistant/sowi-markdown.pipe';

@Component({
  imports: [AsyncPipe, RouterLink, StudyIcon, SowiMarkdownPipe],
  selector: 'study-st11-page',
  styleUrls: [
    './st11-page.css',
    '../../../../shared/ui/student-static-screen.css',
    '../../shared/ui/student-api-page.css',
    '../../shared/ui/student-api-learning.css',
  ],
  templateUrl: './st11-page.html',
})
export class ST11Page implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(ST11LessonService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retryLesson$ = new Subject<void>();
  readonly lessonId = signal(toSafeStudyId(this.route.snapshot.paramMap.get('lessonId')));
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly lesson = signal<StudentLesson | null>(null);
  readonly saving = signal(false);
  readonly completed = signal(false);
  readonly saveError = signal<string | null>(null);
  readonly nextLesson = signal<StudentLesson | null>(null);
  readonly nextLoading = signal(false);
  readonly nextError = signal<string | null>(null);
  readonly noNext = signal(false);
  readonly videoFailed = signal(false);
  readonly positionSaving = signal(false);
  readonly positionError = signal<string | null>(null);
  readonly position = signal(0);
  readonly contents = signal<StudentCourseProgress | null>(null);
  readonly contentsError = signal<string | null>(null);
  readonly contentsLoading = signal(false);
  private duration = 0;
  private lastSavedPosition = 0;
  private queuedPosition = false;

  ngOnInit(): void {
    const lessonId$ = this.route.paramMap.pipe(
      map((params) => toSafeStudyId(params.get('lessonId'))),
      distinctUntilChanged(),
      tap((lessonId) => this.lessonId.set(lessonId)),
    );

    combineLatest([lessonId$, this.retryLesson$.pipe(startWith(undefined))])
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
          this.lesson.set(null);
          this.saving.set(false);
          this.completed.set(false);
          this.saveError.set(null);
          this.nextLesson.set(null);
          this.nextLoading.set(false);
          this.nextError.set(null);
          this.noNext.set(false);
          this.videoFailed.set(false);
          this.positionSaving.set(false);
          this.positionError.set(null);
          this.position.set(0);
          this.contents.set(null);
          this.contentsError.set(null);
          this.contentsLoading.set(false);
          this.duration = 0;
          this.lastSavedPosition = 0;
          this.queuedPosition = false;
        }),
        switchMap(([lessonId]) => this.loadLesson(lessonId)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => this.applyLessonResult(result));
  }

  loadContents(): void {
    const lesson = this.lesson();
    if (!lesson) return;
    this.contentsLoading.set(true);
    this.contentsError.set(null);
    this.data
      .courseProgress(String(lesson.course_id))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.lesson() !== lesson) return;
          this.contentsLoading.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isStudentCourseProgress(response.data, String(lesson.course_id)) ||
            !response.data.lessons
          ) {
            this.contentsError.set('Chưa thể tải mục lục và tiến độ.');
            return;
          }
          this.contents.set(response.data);
        },
        error: (error) => {
          if (this.lesson() !== lesson) return;
          this.contentsLoading.set(false);
          this.contentsError.set(studentApiErrorMessage(error));
        },
      });
  }

  retryLesson(): void {
    this.retryLesson$.next();
  }

  videoUrl(): string | null {
    const raw = this.lesson()?.video_url;
    if (!raw || this.videoFailed()) return null;
    try {
      const url = new URL(raw);
      return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
        ? url.href
        : null;
    } catch {
      return null;
    }
  }

  restorePosition(video: HTMLVideoElement): void {
    this.duration = Number.isFinite(video.duration) ? video.duration : 0;
    const checkpoint = this.lesson()?.position ?? 0;
    const position =
      this.duration > 0 ? Math.min(checkpoint, Math.max(0, this.duration - 0.25)) : 0;
    if (position > 0) video.currentTime = position;
    this.position.set(Math.floor(position));
    this.lastSavedPosition = Math.floor(position);
  }

  trackPosition(video: HTMLVideoElement, force = false): void {
    if (!Number.isFinite(video.currentTime)) return;
    this.position.set(Math.max(0, Math.floor(video.currentTime)));
    if (force || Math.abs(this.position() - this.lastSavedPosition) >= 10) this.savePosition();
  }

  savePosition(): void {
    const lesson = this.lesson();
    if (!lesson || this.saving()) return;
    if (this.positionSaving()) {
      this.queuedPosition = true;
      return;
    }
    const position = this.position();
    const percent = this.completed()
      ? 100
      : this.duration > 0
        ? Math.min(99, Math.floor((position * 100) / this.duration))
        : 0;
    this.positionSaving.set(true);
    this.positionError.set(null);
    this.data
      .saveProgress(String(lesson.id), { position, percent, completed: this.completed() })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.lesson() !== lesson) return;
          this.positionSaving.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_UPDATED' ||
            !isStudentLesson(response.data) ||
            response.data.id !== lesson.id ||
            response.data.position !== position
          ) {
            this.positionError.set('Chưa thể xác nhận vị trí xem đã lưu.');
          } else {
            this.lastSavedPosition = position;
            if (response.data.completed) this.completed.set(true);
          }
          if (this.queuedPosition) {
            this.queuedPosition = false;
            this.savePosition();
          }
        },
        error: (error) => {
          if (this.lesson() !== lesson) return;
          this.positionSaving.set(false);
          this.queuedPosition = false;
          this.positionError.set(studentApiErrorMessage(error));
        },
      });
  }

  complete(): void {
    const lesson = this.lesson();
    if (!lesson || this.saving() || this.positionSaving() || this.completed()) return;
    this.saving.set(true);
    this.saveError.set(null);
    this.data
      .complete(String(lesson.id))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.lesson() !== lesson) return;
          this.saving.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_UPDATED' ||
            !isStudentLesson(response.data) ||
            response.data.id !== lesson.id ||
            response.data.course_id !== lesson.course_id
          ) {
            this.saveError.set('Chưa thể xác nhận đã lưu tiến độ. Hãy thử lại.');
            return;
          }
          this.completed.set(true);
          this.loadContents();
          this.loadNext();
        },
        error: (error: unknown) => {
          if (this.lesson() !== lesson) return;
          this.saving.set(false);
          this.saveError.set(studentApiErrorMessage(error));
        },
      });
  }

  loadNext(): void {
    const lesson = this.lesson();
    if (!lesson || !this.completed() || this.nextLoading()) return;
    this.nextLoading.set(true);
    this.nextError.set(null);
    this.noNext.set(false);
    this.data
      .next(String(lesson.id))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.lesson() !== lesson) return;
          this.nextLoading.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isStudentLesson(response.data) ||
            response.data.course_id !== lesson.course_id ||
            response.data.id === lesson.id ||
            response.data.order < lesson.order ||
            (response.data.order === lesson.order && response.data.id <= lesson.id)
          ) {
            this.nextError.set('Chưa thể xác định bài học tiếp theo.');
            return;
          }
          this.nextLesson.set(response.data);
        },
        error: (error: unknown) => {
          if (this.lesson() !== lesson) return;
          this.nextLoading.set(false);
          if (error instanceof HttpErrorResponse && error.status === 404) this.noNext.set(true);
          else this.nextError.set(studentApiErrorMessage(error));
        },
      });
  }

  lessonStatusLabel(status: string): string {
    return status === 'PUBLISHED' ? 'Đã xuất bản' : 'Trạng thái chưa hỗ trợ';
  }

  private loadLesson(lessonId: string | null) {
    if (!lessonId) return of({ lessonId, response: null, error: null });
    return this.data.lesson(lessonId).pipe(
      map((response) => ({ lessonId, response, error: null })),
      catchError((error: unknown) => of({ lessonId, response: null, error })),
    );
  }

  private applyLessonResult(result: LessonResult): void {
    this.loading.set(false);
    if (!result.lessonId) {
      this.error.set('Không tìm thấy bài học này.');
      return;
    }
    if (result.error !== null) {
      this.error.set(studentApiErrorMessage(result.error));
      return;
    }

    const response = result.response;
    if (!response?.success) {
      this.error.set('Chưa thể tải nội dung bài học. Vui lòng thử lại.');
      return;
    }
    if (response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
      this.error.set('Chưa thể tải nội dung bài học. Vui lòng thử lại.');
      return;
    }
    if (!isStudentLesson(response.data)) {
      this.error.set('Thông tin bài học chưa đúng định dạng. Hãy tải lại trang.');
      return;
    }
    if (toSafeStudyId(response.data.id) !== result.lessonId) {
      this.error.set('Không tìm thấy bài học này.');
      return;
    }
    this.lesson.set(response.data);
    this.loadContents();
    this.completed.set(response.data.completed === true);
    this.position.set(response.data.position ?? 0);
    if (this.completed()) this.loadNext();
  }
}

interface LessonResult {
  lessonId: string | null;
  response: ApiEnvelope<StudentLesson> | null;
  error: unknown | null;
}

function isStudentLesson(value: unknown): value is StudentLesson {
  if (typeof value !== 'object' || value === null) return false;
  const lesson = value as Record<string, unknown>;
  return (
    toSafeStudyId(lesson['id']) !== null &&
    toSafeStudyId(lesson['course_id']) !== null &&
    typeof lesson['title'] === 'string' &&
    typeof lesson['order'] === 'number' &&
    Number.isInteger(lesson['order']) &&
    lesson['status'] === 'PUBLISHED' &&
    (lesson['position'] === undefined ||
      (typeof lesson['position'] === 'number' &&
        Number.isInteger(lesson['position']) &&
        lesson['position'] >= 0 &&
        lesson['position'] <= 2147483647)) &&
    (lesson['progress_percent'] === undefined ||
      (typeof lesson['progress_percent'] === 'number' &&
        Number.isInteger(lesson['progress_percent']) &&
        lesson['progress_percent'] >= 0 &&
        lesson['progress_percent'] <= 100)) &&
    (lesson['completed'] === undefined || typeof lesson['completed'] === 'boolean') &&
    (lesson['content'] === undefined ||
      lesson['content'] === null ||
      typeof lesson['content'] === 'string') &&
    (lesson['video_url'] === undefined ||
      lesson['video_url'] === null ||
      typeof lesson['video_url'] === 'string')
  );
}
