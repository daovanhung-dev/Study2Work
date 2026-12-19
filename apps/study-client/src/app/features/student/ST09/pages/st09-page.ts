import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  Subject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  map,
  merge,
  of,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import type { Observable } from 'rxjs';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { ST09CourseOverviewService } from '../data-access/st09-course-overview.service';
import {
  hasStudentCoursePageCountMismatch,
  isStudentCoursePage,
} from '../../shared/models/student-course-page.guard';
import { isStudentCourseProgress } from '../../shared/models/student-course-progress.guard';
import {
  studentApiErrorMessage,
  studentEnvelopeError,
} from '../../shared/models/student-api-errors';
import type {
  StudentCourseProgress,
  StudentCourseSummary,
  StudentLesson,
  StudentPage,
} from '../../shared/models/student-api.models';
import { toSafeStudyId } from '../../shared/models/student-api.models';

@Component({
  imports: [RouterLink],
  selector: 'study-st09-page',
  styleUrls: ['./st09-page.css', '../../shared/ui/student-api-page.css'],
  templateUrl: './st09-page.html',
})
export class ST09Page implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(ST09CourseOverviewService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retryOverview$ = new Subject<void>();
  readonly courseId = signal(toSafeStudyId(this.route.snapshot.paramMap.get('courseId')));
  readonly enrollmentLoading = signal(true);
  readonly progressLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly course = signal<StudentCourseSummary | null>(null);
  readonly progress = signal<StudentCourseProgress | null>(null);
  readonly notEnrolled = signal(false);
  readonly snapshotMismatch = signal(false);
  readonly curriculumLoading = signal(false);
  readonly curriculumError = signal<string | null>(null);
  readonly lessons = signal<StudentLesson[]>([]);

  ngOnInit(): void {
    const courseId$ = this.route.paramMap.pipe(
      map((params) => toSafeStudyId(params.get('courseId'))),
      distinctUntilChanged(),
      tap((courseId) => this.courseId.set(courseId)),
    );

    combineLatest([courseId$, this.retryOverview$.pipe(startWith(undefined))])
      .pipe(
        tap(() => {
          this.enrollmentLoading.set(true);
          this.progressLoading.set(false);
          this.curriculumLoading.set(false);
          this.curriculumError.set(null);
          this.lessons.set([]);
          this.error.set(null);
          this.course.set(null);
          this.progress.set(null);
          this.notEnrolled.set(false);
          this.snapshotMismatch.set(false);
        }),
        switchMap(([courseId]) => this.loadOverview(courseId)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => this.applyOverviewResult(result));
  }

  retry(): void {
    if (this.courseId()) this.retryOverview$.next();
  }

  checkpoint(lessonId: number) {
    return this.progress()?.lessons?.find((item) => item.id === lessonId);
  }

  checkpointLabel(lessonId: number): string {
    const status = this.checkpoint(lessonId)?.status;
    return status === 'COMPLETED'
      ? 'Đã hoàn thành'
      : status === 'IN_PROGRESS'
        ? 'Đang học'
        : status === 'NOT_STARTED'
          ? 'Chưa học'
          : 'Chưa tải tiến độ';
  }

  progressWidth(): number {
    return Math.max(0, Math.min(100, this.progress()?.progress_percent ?? 0));
  }

  isCourseCompleted(): boolean {
    const progress = this.progress();
    return progress?.has_content === true && progress.progress_percent === 100;
  }

  private loadOverview(courseId: string | null): Observable<OverviewResult> {
    if (!courseId) return of({ type: 'invalid-course-id' });

    return this.findEnrolledCourse(courseId, 1, 'ACTIVE').pipe(
      switchMap((lookup) => {
        if (lookup.type !== 'found') return of(lookup);

        this.course.set(lookup.course);
        this.snapshotMismatch.set(lookup.snapshotMismatch);
        this.enrollmentLoading.set(false);
        this.progressLoading.set(true);
        this.curriculumLoading.set(true);
        return merge(
          this.data.progress(courseId).pipe(
            map((response) => ({ type: 'progress', courseId, response }) as const),
            catchError((error: unknown) => of({ type: 'progress-error', error } as const)),
          ),
          this.data.curriculum(courseId).pipe(
            map((response) => ({ type: 'curriculum', courseId, response }) as const),
            catchError((error: unknown) => of({ type: 'curriculum-error', error } as const)),
          ),
        );
      }),
      catchError((error: unknown) =>
        of({
          type: 'request-error',
          message: studentApiErrorMessage(error),
        } as const),
      ),
    );
  }

  private findEnrolledCourse(
    courseId: string,
    page: number,
    status: 'ACTIVE' | 'COMPLETED',
  ): Observable<CourseLookupResult> {
    return this.data.courses(page, status).pipe(
      switchMap((response) => {
        const issue = envelopeIssue(response);
        if (issue) return of({ type: 'request-error', message: issue } as const);
        if (response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
          return of({
            type: 'request-error',
            message: 'Chưa thể xác nhận khóa học đang hoạt động.',
          } as const);
        }
        if (!isStudentCoursePage(response.data, page, status)) {
          return of({
            type: 'request-error',
            message: 'Danh sách khóa học chưa đúng định dạng. Hãy tải lại trang.',
          } as const);
        }

        const snapshotMismatch = hasStudentCoursePageCountMismatch(response.data);
        const match = response.data.items.find(
          (item) => toSafeStudyId(item.course_id) === courseId,
        );
        if (match)
          return of({
            type: 'found',
            course: match,
            snapshotMismatch,
          } as const);
        if (snapshotMismatch) return of({ type: 'snapshot-mismatch' } as const);
        if (page < response.data.pagination.total_pages) {
          return this.findEnrolledCourse(courseId, page + 1, status);
        }
        if (status === 'ACTIVE') return this.findEnrolledCourse(courseId, 1, 'COMPLETED');
        return of({ type: 'not-enrolled' } as const);
      }),
      catchError((error: unknown) =>
        of({
          type: 'request-error',
          message: studentApiErrorMessage(error),
        } as const),
      ),
    );
  }

  private applyOverviewResult(result: OverviewResult): void {
    if (result.type === 'curriculum-error') {
      this.curriculumLoading.set(false);
      this.curriculumError.set(studentApiErrorMessage(result.error));
      return;
    }
    if (result.type === 'curriculum') {
      this.curriculumLoading.set(false);
      if (
        envelopeIssue(result.response) ||
        result.response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
        !isCurriculum(result.response.data, result.courseId)
      ) {
        this.curriculumError.set('Chưa thể tải danh sách bài học. Hãy thử lại.');
      } else {
        this.lessons.set(result.response.data.items);
      }
      return;
    }
    this.progressLoading.set(false);
    if (result.type === 'invalid-course-id') {
      this.error.set('Không tìm thấy khóa học này.');
      this.enrollmentLoading.set(false);
      return;
    }
    if (result.type === 'not-enrolled') {
      this.notEnrolled.set(true);
      this.enrollmentLoading.set(false);
      return;
    }
    if (result.type === 'snapshot-mismatch') {
      this.snapshotMismatch.set(true);
      this.enrollmentLoading.set(false);
      return;
    }
    if (result.type === 'request-error') {
      this.error.set(result.message);
      this.enrollmentLoading.set(false);
      return;
    }
    if (result.type === 'progress-error') {
      if (result.error instanceof HttpErrorResponse && result.error.status === 404) {
        this.error.set('Không còn xác minh được ghi danh hoặc tiến độ cho khóa học này.');
      } else {
        this.error.set(studentApiErrorMessage(result.error));
      }
      return;
    }

    const issue = envelopeIssue(result.response);
    if (issue) {
      this.error.set(issue);
    } else if (result.response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
      this.error.set('Chưa thể tải tiến độ khóa học.');
    } else if (!isStudentCourseProgress(result.response.data, result.courseId)) {
      this.error.set('Dữ liệu tiến độ chưa đúng định dạng. Hãy tải lại trang.');
    } else {
      this.progress.set(result.response.data);
    }
  }
}

type CourseLookupResult =
  | { type: 'found'; course: StudentCourseSummary; snapshotMismatch: boolean }
  | { type: 'snapshot-mismatch' }
  | { type: 'not-enrolled' }
  | { type: 'request-error'; message: string };

type OverviewResult =
  | { type: 'invalid-course-id' }
  | { type: 'snapshot-mismatch' }
  | { type: 'not-enrolled' }
  | { type: 'request-error'; message: string }
  | {
      type: 'progress';
      courseId: string;
      response: ApiEnvelope<StudentCourseProgress>;
    }
  | { type: 'progress-error'; error: unknown }
  | {
      type: 'curriculum';
      courseId: string;
      response: ApiEnvelope<StudentPage<StudentLesson>>;
    }
  | { type: 'curriculum-error'; error: unknown };

function isCurriculum(value: unknown, courseId: string): value is StudentPage<StudentLesson> {
  if (!value || typeof value !== 'object') return false;
  const page = value as StudentPage<StudentLesson>;
  if (
    !Array.isArray(page.items) ||
    !page.pagination ||
    page.pagination.page !== 1 ||
    page.pagination.total !== page.items.length ||
    page.pagination.size !== page.items.length ||
    page.pagination.total_pages !== (page.items.length ? 1 : 0)
  )
    return false;
  const ids = new Set<string>();
  return page.items.every((lesson) => {
    if (!lesson || typeof lesson !== 'object') return false;
    const id = toSafeStudyId(lesson.id);
    if (
      !id ||
      ids.has(id) ||
      toSafeStudyId(lesson.course_id) !== courseId ||
      typeof lesson.title !== 'string' ||
      !Number.isInteger(lesson.order) ||
      lesson.status !== 'PUBLISHED'
    )
      return false;
    ids.add(id);
    return true;
  });
}

function envelopeIssue(value: unknown): string | null {
  if (
    typeof value !== 'object' ||
    value === null ||
    typeof (value as Record<string, unknown>)['success'] !== 'boolean' ||
    typeof (value as Record<string, unknown>)['message'] !== 'string' ||
    typeof (value as Record<string, unknown>)['businessCode'] !== 'string' ||
    !('data' in value)
  ) {
    return 'Yêu cầu chưa được hoàn tất. Vui lòng thử lại.';
  }
  const response = value as ApiEnvelope<unknown>;
  return studentEnvelopeError(response.success, response.message);
}
