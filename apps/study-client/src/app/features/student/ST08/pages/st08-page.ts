import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';

import { ST08CoursesService } from '../data-access/st08-courses.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import {
  hasStudentCoursePageCountMismatch,
  isStudentCoursePage,
} from '../../shared/models/student-course-page.guard';
import {
  studentApiErrorMessage,
  studentEnvelopeError,
} from '../../shared/models/student-api-errors';
import type {
  StudentCourseSummary,
  StudentPagination,
} from '../../shared/models/student-api.models';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import { StudentPublicFrame } from '../../../../shared/ui/student-public-frame';
import { isStudentCourseProgress } from '../../shared/models/student-course-progress.guard';
import type { StudentCourseProgress } from '../../shared/models/student-api.models';

@Component({
  imports: [DatePipe, RouterLink, StudentPublicFrame],
  selector: 'study-st08-page',
  styleUrls: ['./st08-page.css', '../../shared/ui/student-api-page.css'],
  templateUrl: './st08-page.html',
})
export class ST08Page implements OnInit {
  private readonly data = inject(ST08CoursesService);
  private readonly destroyRef = inject(DestroyRef);
  private progressSubscriptions = new Subscription();
  readonly courseProgress = signal<Record<string, StudentCourseProgress>>({});
  readonly progressLoading = signal<Record<string, boolean>>({});
  readonly progressErrors = signal<Record<string, string>>({});
  private loadGeneration = 0;
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly courses = signal<StudentCourseSummary[]>([]);
  readonly pagination = signal<StudentPagination | null>(null);
  readonly page = signal(1);
  readonly filter = signal<'all' | 'active' | 'completed'>('all');
  readonly snapshotMismatch = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => this.progressSubscriptions.unsubscribe());
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.progressSubscriptions.unsubscribe();
    this.progressSubscriptions = new Subscription();
    this.courseProgress.set({});
    this.progressLoading.set({});
    this.progressErrors.set({});
    this.loading.set(true);
    this.error.set(null);
    this.snapshotMismatch.set(false);
    this.courses.set([]);
    this.pagination.set(null);
    const requestedPage = this.page();
    const requestedFilter = this.filter();
    const requestedStatus =
      requestedFilter === 'all' ? undefined : requestedFilter === 'active' ? 'ACTIVE' : 'COMPLETED';
    const generation = ++this.loadGeneration;
    this.data
      .courses(requestedPage, requestedStatus)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (generation !== this.loadGeneration) return;
          const issue = envelopeIssue(response);
          if (issue) this.error.set(issue);
          else if (response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
            this.error.set('Chưa thể tải khóa học. Vui lòng thử lại.');
          } else if (!isStudentCoursePage(response.data, requestedPage, requestedStatus)) {
            this.error.set('Danh sách khóa học chưa đúng định dạng. Hãy tải lại trang.');
          } else {
            const lastAvailablePage = Math.max(response.data.pagination.total_pages, 1);
            if (requestedPage > lastAvailablePage) {
              this.page.set(lastAvailablePage);
              this.load();
              return;
            }
            this.snapshotMismatch.set(hasStudentCoursePageCountMismatch(response.data));
            this.courses.set(response.data.items);
            this.pagination.set(response.data.pagination);
            for (const course of response.data.items) {
              if (course.enrollment_status === 'ACTIVE')
                this.loadCourseProgress(String(course.course_id), generation);
            }
          }
          this.loading.set(false);
        },
        error: (error: unknown) => {
          if (generation !== this.loadGeneration) return;
          this.error.set(studentApiErrorMessage(error));
          this.loading.set(false);
        },
      });
  }

  changePage(delta: number): void {
    const nextPage = this.page() + delta;
    const totalPages = this.pagination()?.total_pages ?? 0;
    if (this.snapshotMismatch() || nextPage < 1 || nextPage > totalPages) return;
    this.page.set(nextPage);
    this.load();
  }

  retryProgress(courseId: number): void {
    const id = toSafeStudyId(courseId);
    if (
      !id ||
      this.progressLoading()[id] ||
      !this.courses().some(
        (course) => course.course_id === courseId && course.enrollment_status === 'ACTIVE',
      )
    )
      return;
    this.loadCourseProgress(id, this.loadGeneration);
  }

  private loadCourseProgress(courseId: string, generation: number): void {
    this.progressLoading.update((values) => ({ ...values, [courseId]: true }));
    this.progressErrors.update((values) => ({ ...values, [courseId]: '' }));
    this.progressSubscriptions.add(
      this.data
        .courseProgress(courseId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response) => {
            if (generation !== this.loadGeneration) return;
            this.progressLoading.update((values) => ({ ...values, [courseId]: false }));
            if (
              envelopeIssue(response) ||
              response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
              !isStudentCourseProgress(response.data, courseId)
            ) {
              this.progressErrors.update((values) => ({
                ...values,
                [courseId]: 'Chưa thể xác nhận tiến độ khóa học.',
              }));
              return;
            }
            this.courseProgress.update((values) => ({ ...values, [courseId]: response.data }));
          },
          error: (error) => {
            if (generation !== this.loadGeneration) return;
            this.progressLoading.update((values) => ({ ...values, [courseId]: false }));
            this.progressErrors.update((values) => ({
              ...values,
              [courseId]: studentApiErrorMessage(error),
            }));
          },
        }),
    );
  }

  changeFilter(filter: 'all' | 'active' | 'completed'): void {
    if (this.filter() === filter) return;
    this.filter.set(filter);
    this.page.set(1);
    this.load();
  }

  safeCourseId(courseId: number): string | null {
    return toSafeStudyId(courseId);
  }

  enrollmentStatusLabel(status: string): string {
    if (status === 'COMPLETED') return 'Đã hoàn thành';
    return status === 'ACTIVE' ? 'Đang học' : 'Trạng thái đang được xác nhận';
  }

  courseStatusLabel(status: string | null | undefined): string {
    if (!status) return 'Chưa có dữ liệu';
    return status === 'PUBLISHED' ? 'Đã xuất bản' : 'Chưa hỗ trợ trạng thái này';
  }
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
