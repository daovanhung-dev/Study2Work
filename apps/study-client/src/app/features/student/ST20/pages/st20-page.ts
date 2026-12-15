import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  EMPTY,
  Subject,
  catchError,
  expand,
  last,
  map,
  of,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import type { Observable } from 'rxjs';

import { ST20ProgressService } from '../data-access/st20-progress.service';
import { parseStudentProgressAggregate } from '../models/st20-progress.guard';
import { isStudentAchievementPage } from '../../shared/models/student-achievement-page.guard';
import {
  hasStudentCoursePageCountMismatch,
  isStudentCoursePage,
} from '../../shared/models/student-course-page.guard';
import {
  studentApiErrorMessage,
  studentEnvelopeError,
} from '../../shared/models/student-api-errors';
import type {
  StudentAchievement,
  StudentCourseProgress,
  StudentCourseSummary,
} from '../../shared/models/student-api.models';

interface CourseNameSnapshot {
  names: Record<string, string>;
  nextPage: number | null;
  warning: string | null;
}

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'study-st20-page',
  styleUrls: [
    '../../shared/ui/student-api-page.css',
    '../../shared/ui/student-api-community.css',
    '../../../../shared/ui/student-static-screen.css',
    '../ui/st20-page.css',
  ],
  templateUrl: './st20-page.html',
})
export class ST20Page implements OnInit {
  private readonly data = inject(ST20ProgressService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retryProgress$ = new Subject<void>();
  private readonly retryCourseNames$ = new Subject<void>();
  private readonly retryAchievements$ = new Subject<void>();
  private courseNameLoaderStarted = false;

  readonly progressLoading = signal(true);
  readonly progressError = signal<string | null>(null);
  readonly progressDataWarning = signal<string | null>(null);
  readonly courseProgress = signal<StudentCourseProgress[]>([]);
  readonly courseNamesLoading = signal(true);
  readonly courseNamesWarning = signal<string | null>(null);
  readonly courseNames = signal<Record<string, string>>({});
  readonly achievementsLoading = signal(true);
  readonly achievementsError = signal<string | null>(null);
  readonly achievementsSnapshotMismatch = signal(false);
  readonly achievements = signal<StudentAchievement[]>([]);

  ngOnInit(): void {
    this.loadProgress();
    this.loadAchievements();
  }

  courseName(courseId: string): string {
    return this.courseNames()[courseId] ?? `Khóa học ${courseId}`;
  }

  needsCourseNameWarning(): boolean {
    return this.courseProgress().some((progress) => !this.courseNames()[progress.course_id]);
  }

  retryProgress(): void {
    this.retryProgress$.next();
  }

  retryCourseNames(): void {
    this.retryCourseNames$.next();
  }

  retryAchievements(): void {
    this.retryAchievements$.next();
  }

  private loadProgress(): void {
    this.retryProgress$
      .pipe(
        startWith(undefined),
        tap(() => {
          this.progressLoading.set(true);
          this.progressError.set(null);
          this.progressDataWarning.set(null);
          this.courseProgress.set([]);
          this.courseNamesLoading.set(true);
          this.courseNamesWarning.set(null);
          this.courseNames.set({});
        }),
        switchMap(() =>
          this.data.aggregateProgress().pipe(
            map((response) => ({ response, error: null })),
            catchError((error: unknown) => of({ response: null, error })),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => {
        this.progressLoading.set(false);
        if (result.error !== null) {
          this.progressError.set(studentApiErrorMessage(result.error));
          this.finishCourseNamesWithoutProgress();
          return;
        }
        if (!result.response) {
          this.progressError.set('Chưa thể tải tiến độ học tập. Vui lòng thử lại.');
          this.finishCourseNamesWithoutProgress();
          return;
        }
        const envelopeIssue = studentEnvelopeError(result.response.success, result.response.message);
        if (envelopeIssue) {
          this.progressError.set(envelopeIssue);
          this.finishCourseNamesWithoutProgress();
          return;
        }
        if (result.response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
          this.progressError.set('Chưa thể tải tiến độ học tập. Vui lòng thử lại.');
          this.finishCourseNamesWithoutProgress();
          return;
        }

        const aggregate = parseStudentProgressAggregate(result.response.data);
        if (!aggregate) {
          this.progressError.set('Dữ liệu tiến độ chưa đúng định dạng. Hãy tải lại trang.');
          this.finishCourseNamesWithoutProgress();
          return;
        }
        this.courseProgress.set(aggregate.courses);
        if (aggregate.invalidRecordCount > 0) {
          this.progressDataWarning.set(
            `${aggregate.invalidRecordCount} bản ghi tiến độ chưa đồng bộ được; các bản ghi hợp lệ vẫn được giữ lại.`,
          );
        }
        this.loadCourseNames();
      });
  }

  private loadCourseNames(): void {
    if (this.courseNameLoaderStarted) {
      this.retryCourseNames$.next();
      return;
    }
    this.courseNameLoaderStarted = true;
    this.retryCourseNames$
      .pipe(
        startWith(undefined),
        tap(() => {
          this.courseNamesLoading.set(true);
          this.courseNamesWarning.set(null);
          this.courseNames.set({});
        }),
        switchMap(() => {
          const firstPage: Observable<CourseNameSnapshot> = this.courseProgress().length === 0
            ? of({ names: {}, nextPage: null, warning: null } satisfies CourseNameSnapshot)
            : this.loadCourseNamePage(1, { names: {}, nextPage: null, warning: null });
          return firstPage.pipe(
            expand((snapshot: CourseNameSnapshot) =>
              snapshot.nextPage === null
                ? EMPTY
                : this.loadCourseNamePage(snapshot.nextPage, snapshot),
            ),
            last(),
            catchError((error: unknown) =>
              of({
                names: {},
                nextPage: null,
                warning: studentApiErrorMessage(error),
              }),
            ),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((snapshot) => {
        this.courseNamesLoading.set(false);
        this.courseNames.set(snapshot.names);
        this.courseNamesWarning.set(snapshot.warning);
      });
  }

  private loadCourseNamePage(
    page: number,
    previous: CourseNameSnapshot,
  ): Observable<CourseNameSnapshot> {
    return this.data.activeCourses(page).pipe(
      map((response) => {
        const envelopeIssue = studentEnvelopeError(response.success, response.message);
        if (
          envelopeIssue ||
          response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
          !isStudentCoursePage(response.data, page, 'ACTIVE')
        ) {
          return {
            names: previous.names,
            nextPage: null,
            warning: previous.warning ?? 'Một số tên khóa học chưa đồng bộ được từ danh sách khóa học.',
          } satisfies CourseNameSnapshot;
        }

        const names = { ...previous.names };
        for (const course of response.data.items) names[String(course.course_id)] = course.name;
        const mismatch = hasStudentCoursePageCountMismatch(response.data);
        const hasMorePages = page < response.data.pagination.total_pages;
        const pageDrift = page > 1 && page > response.data.pagination.total_pages;
        const allProgressRowsNamed = this.courseProgress().every(
          (progress) => names[progress.course_id],
        );
        return {
          names,
          nextPage: mismatch || pageDrift || allProgressRowsNamed
            ? null
            : hasMorePages
              ? page + 1
              : null,
          warning:
            previous.warning ??
            (mismatch || pageDrift
              ? 'Danh sách khóa học thay đổi trong lúc đồng bộ; một số tên có thể chưa khớp.'
              : null),
        } satisfies CourseNameSnapshot;
      }),
      catchError((error: unknown) =>
        of({
          names: previous.names,
          nextPage: null,
          warning: previous.warning ?? studentApiErrorMessage(error),
        }),
      ),
    );
  }

  private finishCourseNamesWithoutProgress(): void {
    this.courseNamesLoading.set(false);
    this.courseNamesWarning.set(null);
    this.courseNames.set({});
  }

  private loadAchievements(): void {
    this.retryAchievements$
      .pipe(
        startWith(undefined),
        tap(() => {
          this.achievementsLoading.set(true);
          this.achievementsError.set(null);
          this.achievementsSnapshotMismatch.set(false);
          this.achievements.set([]);
        }),
        switchMap(() =>
          this.data.achievements().pipe(
            map((response) => ({ response, error: null })),
            catchError((error: unknown) => of({ response: null, error })),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => {
        this.achievementsLoading.set(false);
        if (result.error !== null) {
          this.achievementsError.set(studentApiErrorMessage(result.error));
          return;
        }
        if (!result.response) {
          this.achievementsError.set('Chưa thể tải thành tích. Vui lòng thử lại.');
          return;
        }
        const envelopeIssue = studentEnvelopeError(result.response.success, result.response.message);
        if (envelopeIssue) {
          this.achievementsError.set(envelopeIssue);
          return;
        }
        if (result.response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
          this.achievementsError.set('Chưa thể tải thành tích. Vui lòng thử lại.');
          return;
        }
        if (!isStudentAchievementPage(result.response.data)) {
          this.achievementsError.set('Danh sách thành tích chưa đúng định dạng. Hãy tải lại trang.');
          return;
        }
        this.achievementsSnapshotMismatch.set(
          result.response.data.pagination.total !== result.response.data.items.length,
        );
        this.achievements.set(result.response.data.items);
      });
  }
}
