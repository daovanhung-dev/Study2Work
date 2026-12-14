import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { SH05Page } from './sh05-page';

describe('SH05Page', () => {
  beforeEach(() => window.history.replaceState({}, '', '/'));

  it('presents the safe 401 message and trace without claiming the session expired', async () => {
    await TestBed.configureTestingModule({ imports: [SH05Page], providers: [provideRouter([])] }).compileComponents();

    const fixture = TestBed.createComponent(SH05Page);
    fixture.componentRef.setInput(
      'errorResponse',
      errorResponse(401, 'DESIGN_AUTHENTICATION_REQUIRED', 'Authentication required.', 'trace-401'),
    );
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-screen-id="SH-05"]')).not.toBeNull();
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Không thể xác thực yêu cầu');
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'Authentication required.',
    );
    expect(root.textContent?.toLowerCase()).not.toContain('expired');
    expect(root.querySelector('study-sh05-trace-card code')?.textContent).toBe('trace-401');
    expect(root.querySelector('a.error-card__back')).toBeNull();
  });

  it('does not render invalid or mismatched error context', async () => {
    await TestBed.configureTestingModule({ imports: [SH05Page], providers: [provideRouter([])] }).compileComponents();

    const fixture = TestBed.createComponent(SH05Page);
    fixture.componentRef.setInput(
      'errorResponse',
      errorResponse(401, 'DESIGN_ACCESS_DENIED', 'Access denied.', 'trace-wrong'),
    );
    fixture.detectChanges();

    expect(
      (fixture.nativeElement as HTMLElement).querySelector('[data-screen-id="SH-05"]'),
    ).toBeNull();
  });

  it('keeps SH-05 open when a denied route is not an approved return destination', async () => {
    window.history.replaceState({
      sh05Error: {
        kind: 'access-denied',
        status: 403,
        message: 'Access denied.',
        traceId: 'trace-403',
        traceIdConflict: false,
      },
      sh05ReturnTo: '/student/profile',
    }, '', '/forbidden');
    await TestBed.configureTestingModule({ imports: [SH05Page], providers: [provideRouter([])] }).compileComponents();

    const fixture = TestBed.createComponent(SH05Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Bạn không có quyền truy cập');
    expect(root.querySelector('a.error-card__back')).toBeNull();
  });

  it('allows only a public route and drops its query and fragment', async () => {
    window.history.replaceState({
      sh05Error: {
        kind: 'access-denied',
        status: 403,
        message: 'Access denied.',
        traceId: 'trace-403',
        traceIdConflict: false,
      },
      sh05ReturnTo: '/courses?token=private#results',
    }, '', '/forbidden');
    await TestBed.configureTestingModule({ imports: [SH05Page], providers: [provideRouter([])] }).compileComponents();

    const fixture = TestBed.createComponent(SH05Page);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('a.error-card__back')?.getAttribute('href'))
      .toBe('/courses');
  });

  it('blocks external open-redirect return targets and hides login button on 403 (UTC_SH-05)', async () => {
    window.history.replaceState({
      sh05Error: {
        kind: 'access-denied',
        status: 403,
        message: 'Access denied.',
        traceId: 'trace-403-ext',
        traceIdConflict: false,
      },
      sh05ReturnTo: 'https://evil.example/phish',
    }, '', '/forbidden');
    await TestBed.configureTestingModule({ imports: [SH05Page], providers: [provideRouter([])] }).compileComponents();

    const fixture = TestBed.createComponent(SH05Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance.returnTo()).toBeNull();
    expect(root.querySelector('a.error-card__back')).toBeNull();
    expect(root.querySelector('a.error-card__login')).toBeNull();
  });
});

function errorResponse(
  status: number,
  businessCode: string,
  message: string,
  traceId: string,
): HttpErrorResponse {
  return new HttpErrorResponse({
    status,
    headers: new HttpHeaders({ 'X-Trace-Id': traceId }),
    error: { success: false, businessCode, message, traceId, data: null, meta: {} },
  });
}
