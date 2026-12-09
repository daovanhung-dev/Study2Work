import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';

import { StudentSessionService } from '../../../../core/auth/student-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { GuestPublicCoursePage } from '../../../guest/shared/models/guest-course.models';
import { CourseDetailService } from '../../../shared/course-catalog/data-access/course-detail.service';

type CheckoutState = 'loading' | 'unavailable' | 'not-found' | 'error';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'study-st05-page',
  styleUrl: './st05-page.css',
  templateUrl: './st05-page.html',
})
export class ST05Page {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly courseDetail = inject(CourseDetailService);
  readonly session = inject(StudentSessionService);

  readonly state = signal<CheckoutState>('loading');
  readonly courseId = signal<string>('');

  constructor() {
    this.route.paramMap
      .pipe(
        map((params) => params.get('courseId') ?? ''),
        distinctUntilChanged(),
        switchMap((courseId) => {
          this.courseId.set(courseId);
          if (!courseId) return of<CheckoutState>('not-found');

          this.state.set('loading');
          return this.courseDetail.getCourse<GuestPublicCoursePage>(courseId).pipe(
            map((response) => this.mapCourseResponse(response)),
            catchError((error: unknown) => of(this.mapCourseError(error))),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((state) => this.state.set(state));
  }

  logout(): void {
    this.session.endLocalSession();
  }

  private mapCourseResponse(response: ApiEnvelope<GuestPublicCoursePage>): CheckoutState {
    if (!response.success || response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') return 'error';

    const course = response.data.items[0];
    return course?.status === 'PUBLISHED' ? 'unavailable' : 'not-found';
  }

  private mapCourseError(error: unknown): CheckoutState {
    return error instanceof HttpErrorResponse && error.status === 404 ? 'not-found' : 'error';
  }
}
