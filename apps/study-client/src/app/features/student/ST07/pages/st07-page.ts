import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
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

import { StudentPublicFrame } from '../../../../shared/ui/student-public-frame';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import { isStudentEnrollment } from '../../shared/models/student-enrollment.guard';
import { studentApiErrorMessage } from '../../shared/models/student-api-errors';
import { ST07EnrollmentResultService } from '../data-access/st07-enrollment-result.service';

@Component({
  imports: [RouterLink, StudentPublicFrame],
  selector: 'study-st07-page',
  styleUrl: './st07-page.css',
  templateUrl: './st07-page.html',
})
export class ST07Page {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(ST07EnrollmentResultService);
  private readonly retry$ = new Subject<void>();
  readonly courseId = signal<string | null>(null);
  readonly loading = signal(true);
  readonly confirmed = signal(false);
  readonly error = signal<string | null>(null);

  constructor() {
    combineLatest([
      this.route.paramMap.pipe(
        map((params) => toSafeStudyId(params.get('courseId'))),
        distinctUntilChanged(),
      ),
      this.retry$.pipe(startWith(undefined)),
    ])
      .pipe(
        tap(([id]) => {
          this.courseId.set(id);
          this.loading.set(true);
          this.confirmed.set(false);
          this.error.set(null);
        }),
        switchMap(([id]) =>
          id
            ? this.data.enrollment(id).pipe(
                map((response) => ({ id, response, error: null })),
                catchError((error: unknown) => of({ id, response: null, error })),
              )
            : of({ id, response: null, error: null }),
        ),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(({ id, response, error }) => {
        this.loading.set(false);
        if (error) {
          if (!(error instanceof HttpErrorResponse && error.status === 404)) {
            this.error.set(studentApiErrorMessage(error));
          }
          return;
        }
        if (!id) return;
        if (
          !response?.success ||
          response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
          !isStudentEnrollment(response.data) ||
          toSafeStudyId(response.data.course_id) !== id
        ) {
          this.error.set('Chưa thể xác nhận kết quả đăng ký. Hãy thử lại.');
          return;
        }
        this.confirmed.set(response.data.status === 'ACTIVE');
      });
  }

  retry(): void {
    this.retry$.next();
  }
}
