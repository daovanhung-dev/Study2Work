import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { ST07EnrollmentResultService } from '../data-access/st07-enrollment-result.service';
import { ST07Page } from './st07-page';

describe('ST07Page', () => {
  const enrollment = vi.fn();
  beforeEach(async () => {
    enrollment.mockReset().mockReturnValue(of(envelope()));
    await TestBed.configureTestingModule({
      imports: [ST07Page],
      providers: [
        provideRouter([{ path: 'student/enroll/result/:courseId', component: ST07Page }]),
        { provide: ST07EnrollmentResultService, useValue: { enrollment } },
      ],
    }).compileComponents();
  });
  afterEach(() => TestBed.resetTestingModule());

  it('confirms success only for an active enrollment matching the route', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/enroll/result/42', ST07Page);
    expect(enrollment).toHaveBeenCalledExactlyOnceWith('42');
    expect(harness.routeNativeElement?.textContent).toContain('Đăng ký thành công');
    expect(
      harness.routeNativeElement?.querySelector('a[href="/student/courses/42"]'),
    ).not.toBeNull();
  });

  it.each(['CANCELLED', 'PENDING', 'COMPLETED'])(
    'does not report active enrollment for %s',
    async (status) => {
      enrollment.mockReturnValueOnce(of(envelope(status)));
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl('/student/enroll/result/42', ST07Page);
      expect(harness.routeNativeElement?.textContent).not.toContain('Đăng ký thành công');
    },
  );

  it('rejects enrollment for another course', async () => {
    const response = envelope();
    response.data.course_id = 99;
    enrollment.mockReturnValueOnce(of(response));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/enroll/result/42', ST07Page);
    expect(harness.routeNativeElement?.textContent).not.toContain('Đăng ký thành công');
  });

  it('offers a read-only retry after a failed lookup', async () => {
    enrollment.mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 500 })));
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/student/enroll/result/42', ST07Page);
    expect(page.error()).toBeTruthy();
    page.retry();
    harness.fixture.detectChanges();
    expect(page.confirmed()).toBe(true);
    expect(enrollment).toHaveBeenCalledTimes(2);
  });

  it('does not request an invalid course or infer success for a missing enrollment', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/enroll/result/invalid', ST07Page);
    expect(enrollment).not.toHaveBeenCalled();
    enrollment.mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 404 })));
    await harness.navigateByUrl('/student/enroll/result/42', ST07Page);
    expect(harness.routeNativeElement?.textContent).toContain('Chưa thể xác nhận kết quả đăng ký.');
  });
});

function envelope(status = 'ACTIVE') {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Retrieved.',
    data: {
      id: 1,
      course_id: 42,
      user_id: 9,
      status,
      enrolled_at: '2026-12-12T01:00:00Z',
    },
  };
}
