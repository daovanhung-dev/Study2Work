import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, Subject } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ST06PaymentService } from '../data-access/st06-payment.service';
import { ST06Page } from './st06-page';

const order = { id: 42, course_id: 43, user_id: 5, amount: '125000.00', currency: 'VND', status: 'PENDING', payment_provider: 'LOCAL_TEST', test_mode: true, created_at: '2026-12-12T10:00:00Z' };
const paid = { order_id: 42, course_id: 43, payment_id: 1, enrollment_id: 1, amount: '125000.00', currency: 'VND', status: 'PAID', test_mode: true };
const envelope = (data: unknown, businessCode = 'DESIGN_RESOURCE_RETRIEVED') => ({ success: true, businessCode, data });
describe('ST06Page local test payment', () => {
  let data: { order: ReturnType<typeof vi.fn>; pay: ReturnType<typeof vi.fn> };
  beforeEach(async () => {
    data = { order: vi.fn(() => of(envelope(order))), pay: vi.fn(() => of(envelope(paid, 'DESIGN_RESOURCE_CREATED'))) };
    await TestBed.configureTestingModule({ imports: [ST06Page], providers: [provideRouter([{ path: 'student/pay/:orderId', component: ST06Page }]), { provide: ST06PaymentService, useValue: data }] }).compileComponents();
  });
  afterEach(() => TestBed.resetTestingModule());
  it('reads an owned order without paying automatically', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/pay/42', ST06Page);
    expect(data.order).toHaveBeenCalledWith('42');
    expect(data.pay).not.toHaveBeenCalled();
    expect(harness.routeNativeElement?.textContent).toContain('Không thu tiền thật');
  });
  it('waits for confirmed payment and blocks repeated clicks', async () => {
    const pending = new Subject<ReturnType<typeof envelope>>();
    data.pay.mockReturnValue(pending);
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/student/pay/42', ST06Page);
    page.pay(); page.pay();
    expect(data.pay).toHaveBeenCalledTimes(1);
    expect(page.result()).toBeNull();
    pending.next(envelope(paid, 'DESIGN_RESOURCE_CREATED')); pending.complete();
    harness.fixture.detectChanges();
    expect(page.order()?.status).toBe('PAID');
    expect(harness.routeNativeElement?.querySelector('a[href="/student/enroll/result/43"]')).not.toBeNull();
  });
  it('rejects payment data for a different order', async () => {
    data.pay.mockReturnValue(of(envelope({ ...paid, order_id: 99 }, 'DESIGN_RESOURCE_CREATED')));
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/student/pay/42', ST06Page);
    page.pay();
    expect(page.result()).toBeNull();
    expect(page.paymentError()).not.toBeNull();
  });
});
