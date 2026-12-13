import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type {
  GuestPublicCourse,
  GuestPublicCoursePage,
} from '../../../guest/shared/models/guest-course.models';
import { isGuestPublicCoursePage } from '../../../guest/shared/models/guest-course.models';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import { CourseDetailService } from '../../../shared/course-catalog/data-access/course-detail.service';
import { ST05CheckoutService } from '../data-access/st05-checkout.service';
import {
  isStudentOrder,
  isPaymentProviderList,
  type StudentPaymentProvider,
} from '../../shared/models/student-checkout.models';
import { studentApiErrorMessage } from '../../shared/models/student-api-errors';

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
  private readonly checkout = inject(ST05CheckoutService);
  private readonly router = inject(Router);

  readonly state = signal<CheckoutState>('loading');
  readonly course = signal<GuestPublicCourse | null>(null);
  readonly providers = signal<StudentPaymentProvider[]>([]);
  readonly providersLoading = signal(false);
  readonly providersError = signal<string | null>(null);
  readonly creatingOrder = signal(false);
  readonly orderError = signal<string | null>(null);

  constructor() {
    this.route.paramMap
      .pipe(
        map((params) => toSafeStudyId(params.get('courseId'))),
        distinctUntilChanged(),
        switchMap((courseId) => {
          this.course.set(null);
          this.providers.set([]);
          this.providersLoading.set(false);
          this.providersError.set(null);
          this.creatingOrder.set(false);
          this.orderError.set(null);
          if (!courseId) return of<CheckoutState>('not-found');

          this.state.set('loading');
          return this.courseDetail.getCourse<GuestPublicCoursePage>(courseId).pipe(
            map((response) => this.mapCourseResponse(response, courseId)),
            catchError((error: unknown) => of(this.mapCourseError(error))),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((state) => this.state.set(state));
  }

  formattedPrice(): string {
    const price = Number(this.course()?.price);
    return Number.isFinite(price)
      ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
      : '';
  }

  loadProviders(): void {
    const course = this.course();
    if (!course || this.isFree()) return;
    this.providersLoading.set(true);
    this.providersError.set(null);
    this.checkout
      .providers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.course() !== course) return;
          this.providersLoading.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isPaymentProviderList(response.data)
          ) {
            this.providersError.set('Chưa thể xác nhận phương thức thanh toán.');
            return;
          }
          this.providers.set(response.data.providers);
        },
        error: (error) => {
          if (this.course() !== course) return;
          this.providersLoading.set(false);
          this.providersError.set(studentApiErrorMessage(error));
        },
      });
  }

  createOrder(): void {
    const course = this.course();
    if (!course || this.isFree() || this.creatingOrder() || !this.providers().length) return;
    this.creatingOrder.set(true);
    this.orderError.set(null);
    this.checkout
      .createOrder(course.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.course() !== course) return;
          this.creatingOrder.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_CREATED' ||
            !isStudentOrder(response.data) ||
            response.data.course_id !== course.id ||
            !response.data.test_mode ||
            response.data.payment_provider !== 'LOCAL_TEST'
          ) {
            this.orderError.set('Chưa thể xác nhận đơn hàng. Hãy kiểm tra lại trước khi tiếp tục.');
            return;
          }
          void this.router
            .navigate(['/student/pay', response.data.id])
            .catch(() => this.orderError.set('Đơn đã tạo nhưng chưa mở được trang thanh toán.'));
        },
        error: (error) => {
          if (this.course() !== course) return;
          this.creatingOrder.set(false);
          this.orderError.set(studentApiErrorMessage(error));
        },
      });
  }

  isFree(): boolean {
    return this.course() !== null && Number(this.course()?.price) === 0;
  }

  private mapCourseResponse(
    response: ApiEnvelope<GuestPublicCoursePage>,
    courseId: string,
  ): CheckoutState {
    if (
      !response?.success ||
      response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
      !isGuestPublicCoursePage(response.data)
    )
      return 'error';

    const course = response.data.items[0];
    if (
      response.data.items.length !== 1 ||
      toSafeStudyId(course?.id) !== courseId ||
      course?.status !== 'PUBLISHED'
    )
      return 'not-found';
    if (!Number.isFinite(Number(course.price))) return 'error';
    this.course.set(course);
    if (Number(course.price) > 0) this.loadProviders();
    return 'unavailable';
  }

  private mapCourseError(error: unknown): CheckoutState {
    return error instanceof HttpErrorResponse && error.status === 404 ? 'not-found' : 'error';
  }
}
