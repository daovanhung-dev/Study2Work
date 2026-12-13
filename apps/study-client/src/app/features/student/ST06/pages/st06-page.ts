import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import {
  Subject,
  combineLatest,
  startWith,
  switchMap,
  map,
  distinctUntilChanged,
  tap,
  catchError,
  of,
} from 'rxjs';
import { ST06PaymentService } from '../data-access/st06-payment.service';
import {
  isStudentOrder,
  isLocalPaymentResult,
  type StudentOrder,
  type LocalPaymentResult,
} from '../../shared/models/student-checkout.models';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import { studentApiErrorMessage } from '../../shared/models/student-api-errors';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'study-st06-page',
  styleUrl: './st06-page.css',
  templateUrl: './st06-page.html',
})
export class ST06Page {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(ST06PaymentService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retry$ = new Subject<void>();
  readonly orderId = signal<string | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly order = signal<StudentOrder | null>(null);
  readonly paying = signal(false);
  readonly paymentError = signal<string | null>(null);
  readonly result = signal<LocalPaymentResult | null>(null);

  constructor() {
    combineLatest([
      this.route.paramMap.pipe(
        map((p) => toSafeStudyId(p.get('orderId'))),
        distinctUntilChanged(),
      ),
      this.retry$.pipe(startWith(undefined)),
    ])
      .pipe(
        tap(([id]) => {
          this.orderId.set(id);
          this.loading.set(true);
          this.order.set(null);
          this.result.set(null);
          this.error.set(null);
          this.paymentError.set(null);
          this.paying.set(false);
        }),
        switchMap(([id]) =>
          id
            ? this.data.order(id).pipe(
                map((response) => ({ id, response, error: null })),
                catchError((error: unknown) => of({ id, response: null, error })),
              )
            : of({ id, response: null, error: null }),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ id, response, error }) => {
        this.loading.set(false);
        if (error) {
          this.error.set(studentApiErrorMessage(error));
          return;
        }
        if (!id) {
          this.error.set('Không tìm thấy đơn hàng.');
          return;
        }
        if (
          !response?.success ||
          response.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
          !isStudentOrder(response.data) ||
          String(response.data.id) !== id
        ) {
          this.error.set('Thông tin đơn hàng chưa hợp lệ.');
          return;
        }
        this.order.set(response.data);
      });
  }
  retry(): void {
    if (this.orderId()) this.retry$.next();
  }
  pay(): void {
    const order = this.order();
    if (
      !order ||
      this.paying() ||
      this.result() ||
      !order.test_mode ||
      order.payment_provider !== 'LOCAL_TEST'
    )
      return;
    this.paying.set(true);
    this.paymentError.set(null);
    this.data
      .pay(order.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (this.order() !== order) return;
          this.paying.set(false);
          if (
            !response?.success ||
            response.businessCode !== 'DESIGN_RESOURCE_CREATED' ||
            !isLocalPaymentResult(response.data) ||
            response.data.order_id !== order.id ||
            response.data.course_id !== order.course_id ||
            Number(response.data.amount) !== Number(order.amount)
          ) {
            this.paymentError.set('Chưa thể xác nhận thanh toán. Hãy kiểm tra lại đơn hàng.');
            return;
          }
          this.result.set(response.data);
          this.order.set({ ...order, status: 'PAID' });
        },
        error: (error) => {
          if (this.order() !== order) return;
          this.paying.set(false);
          this.paymentError.set(studentApiErrorMessage(error));
        },
      });
  }
  formattedAmount(): string {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
      Number(this.order()?.amount ?? 0),
    );
  }
}
