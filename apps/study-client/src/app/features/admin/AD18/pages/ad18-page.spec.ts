import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { AD18Page } from './ad18-page';

describe('AD18Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ quizId: '52' }));
    await TestBed.configureTestingModule({
      imports: [AD18Page],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: routeParams.value }, paramMap: routeParams.asObservable() },
        },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('keeps the preview and delete action behind an active Admin session', () => {
    const fixture = TestBed.createComponent(AD18Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Phiên Admin không còn hiệu lực');
    expect(root.querySelector<HTMLButtonElement>('.confirm-action button')?.disabled).toBe(true);
    http.expectNone((request) => request.url.includes('/admin/quizzes/'));
  });

  it.each(['0', 'quiz-52', '9223372036854775808', '9223372036854775807'])(
    'blocks unsafe route ID %s before calling a protected endpoint',
    async (quizId) => {
      await signIn();
      routeParams.next(convertToParamMap({ quizId }));
      const fixture = TestBed.createComponent(AD18Page);
      fixture.detectChanges();

      const root = fixture.nativeElement as HTMLElement;
      expect(root.querySelector<HTMLButtonElement>('.confirm-action button')?.disabled).toBe(true);
      expect(root.querySelector('[role="alert"]')?.textContent).toMatch(/Mã Quiz|vượt khả năng/);
      http.expectNone((request) => request.url.includes('/admin/quizzes/'));
    },
  );

  it('previews the exact Quiz and deletes only after explicit confirmation', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD18Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const detail = http.expectOne('/api/v1/admin/quizzes/52');
    expect(detail.request.method).toBe('GET');
    expect(detail.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    detail.flush(successEnvelope({
      id: 52,
      course_id: 7,
      title: 'Biology review',
      duration_minutes: 30,
      passing_score: '70.00',
      questions: [{ id: 1, text: 'Question', type: 'SINGLE_CHOICE', choices: [] }],
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Biology review');
    expect(root.textContent).toContain('7');
    expect(root.textContent).toContain('1 câu hỏi');
    const checkbox = root.querySelector<HTMLInputElement>('.delete-confirmation input')!;
    const deleteButton = root.querySelector<HTMLButtonElement>('.confirm-action button')!;
    expect(checkbox.checked).toBe(false);
    expect(deleteButton.disabled).toBe(true);

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    expect(deleteButton.disabled).toBe(false);
    deleteButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const deletion = http.expectOne('/api/v1/admin/quizzes/52');
    expect(deletion.request.method).toBe('DELETE');
    expect(deletion.request.body).toBeNull();
    expect(deletion.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    deletion.flush(successEnvelope({
      id: 52,
      status: 'deleted',
      deleted_at: '2026-12-14T04:00:00Z',
    }, 'DESIGN_RESOURCE_DELETED'));
    fixture.detectChanges();

    expect(root.textContent).toContain('Đã xóa bài kiểm tra');
    expect(root.querySelector('a[href="/admin/quizzes"]')).not.toBeNull();
    expect(root.querySelector<HTMLButtonElement>('.confirm-action button')).toBeNull();
  });

  it('reconciles an uncertain delete through a fresh detail read before allowing another attempt', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD18Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/quizzes/52').flush(successEnvelope(quiz()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const checkbox = root.querySelector<HTMLInputElement>('.delete-confirmation input')!;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.confirm-action button')!.click();
    fixture.detectChanges();
    const deletion = http.expectOne('/api/v1/admin/quizzes/52');
    deletion.error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(root.querySelector('[role="status"]')?.textContent).toContain('Kiểm tra lại Quiz');
    root.querySelector<HTMLButtonElement>('.confirm-action button')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const reconciliation = http.expectOne('/api/v1/admin/quizzes/52');
    expect(reconciliation.request.method).toBe('GET');
    reconciliation.flush({
      success: false,
      businessCode: 'DESIGN_RESOURCE_NOT_FOUND',
      message: 'Quiz not found.',
      data: null,
      meta: {},
      traceId: 'reconciled-delete',
    }, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    expect(root.textContent).toContain('Quiz không còn tồn tại; yêu cầu xóa đã được đối soát.');
    expect(root.querySelector('.delete-confirmation')).toBeNull();
  });

  async function signIn(): Promise<void> {
    const login = firstValueFrom(
      TestBed.inject(AdminSessionService).login('admin@example.test', 'password'),
    );
    http.expectOne('/api/v1/auth/login').flush(successEnvelope({
      full_name: 'Admin User',
      email: 'admin@example.test',
      role: 'ADMIN',
      access_token: 'access-token-1',
      refresh_token: 'refresh-token-1',
      token_type: 'bearer',
      expires_in: 60,
      refresh_expires_in: 3600,
    }));
    await login;
  }
});

function quiz() {
  return {
    id: 52,
    course_id: 7,
    title: 'Biology review',
    duration_minutes: 30,
    passing_score: '70.00',
    questions: [{ id: 1, text: 'Question', type: 'SINGLE_CHOICE', choices: [] }],
  };
}

function successEnvelope<T>(
  data: T,
  businessCode = 'DESIGN_RESOURCE_RETRIEVED',
): ApiEnvelope<T> {
  return {
    success: true,
    businessCode,
    message: 'Request completed.',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}
