import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminUserProfile } from '../../admin-api.models';
import { AD04Page } from './ad04-page';

describe('AD04Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ userId: '77' }));
    await TestBed.configureTestingModule({
      imports: [AD04Page],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: routeParams.asObservable() } },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads #69 and displays the matching profile projection', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Đang tải hồ sơ');
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/users/77');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope(profile()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('User Name');
    expect(root.textContent).toContain('user@example.test');
    expect(root.textContent).toContain('MENTOR');
    expect(root.textContent).toContain('ACTIVE');
    expect(root.querySelector<HTMLInputElement>('#user-id')?.value).toBe('77');
    expect(root.querySelector<HTMLInputElement>('#user-phone')?.value).toBe('0900000000');
    expect(root.querySelector<HTMLInputElement>('#user-avatar-url')?.value).toBe('https://media.example.test/avatar.png');
    expect(root.querySelectorAll('a[href="/admin/users/77"]')).toHaveLength(2);
    expect(root.querySelector('img, picture, video, iframe')).toBeNull();
    http.expectNone((candidate) => candidate.method !== 'GET');
  });

  it('preserves the exact large route ID in the #69 request path', async () => {
    await signIn();
    routeParams.next(convertToParamMap({ userId: '9007199254740993' }));
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/users/9007199254740993');
    expect(request.request.method).toBe('GET');
    request.flush({
      success: false,
      businessCode: 'DESIGN_RESOURCE_NOT_FOUND',
      message: 'User not found.',
      data: null,
      meta: {},
      traceId: 'test-trace',
    }, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Không thể tải hồ sơ người dùng');
    http.expectNone('/api/v1/admin/users/9007199254740992');
  });

  it.each(['not-a-number', '9223372036854775808', '-9223372036854775809'])(
    'does not request #69 for invalid route ID %s',
    async (userId) => {
      routeParams.next(convertToParamMap({ userId }));
      const fixture = TestBed.createComponent(AD04Page);
      fixture.detectChanges();
      await fixture.whenStable();

      expect((fixture.nativeElement as HTMLElement).textContent).toContain('Mã người dùng không hợp lệ.');
      http.expectNone((request) => request.url.startsWith('/api/v1/admin/users/'));
    },
  );

  it('saves supported profile fields through #70 and keeps role/email/status read-only', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/77').flush(successEnvelope(profile()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const name = root.querySelector<HTMLInputElement>('#user-name')!;
    name.value = 'Updated User';
    name.dispatchEvent(new Event('input'));
    const phone = root.querySelector<HTMLInputElement>('#user-phone')!;
    phone.value = '0912345678';
    phone.dispatchEvent(new Event('input'));
    const avatar = root.querySelector<HTMLInputElement>('#user-avatar-url')!;
    avatar.value = 'https://media.example.test/new-avatar.png';
    avatar.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(root.querySelector<HTMLInputElement>('#user-role')?.disabled).toBe(true);
    expect(root.querySelector<HTMLInputElement>('#user-email')?.disabled).toBe(true);
    expect(root.querySelector<HTMLInputElement>('#user-status')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(false);
    expect(root.querySelector('input[type="file"]')).toBeNull();
    expect(root.querySelector('textarea')).toBeNull();
    root.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    const request = http.expectOne({ url: '/api/v1/admin/users/77', method: 'PUT' });
    expect(request.request.body).toEqual({
      full_name: 'Updated User',
      phone: '0912345678',
      avatar_url: 'https://media.example.test/new-avatar.png',
      role: 'MENTOR',
    });
    request.flush(updatedEnvelope(profile({
      full_name: 'Updated User',
      phone: '0912345678',
      avatar_url: 'https://media.example.test/new-avatar.png',
    })));
    fixture.detectChanges();
    expect(fixture.componentInstance.isDirty()).toBe(false);
    expect(root.textContent).toContain('Đã lưu thông tin hồ sơ.');
  });

  it('retains the draft after API #70 rejects an invalid update', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/77').flush(successEnvelope(profile()));
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const name = root.querySelector<HTMLInputElement>('#user-name')!;
    name.value = 'Rejected User';
    name.dispatchEvent(new Event('input'));
    root.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    http.expectOne({ url: '/api/v1/admin/users/77', method: 'PUT' }).flush({
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      message: 'Dữ liệu đầu vào không hợp lệ.',
      data: null,
      meta: {},
      traceId: 'test-validation',
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();
    expect(name.value).toBe('Rejected User');
    expect(fixture.componentInstance.canSave()).toBe(true);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Họ tên hoặc số điện thoại không hợp lệ');
  });

  it('requires a #69 reconciliation after an uncertain #70 result', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/77').flush(successEnvelope(profile()));
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const name = root.querySelector<HTMLInputElement>('#user-name')!;
    name.value = 'Maybe saved';
    name.dispatchEvent(new Event('input'));
    root.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    http.expectOne({ url: '/api/v1/admin/users/77', method: 'PUT' }).flush(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainSave()).toBe(true);
    expect(fixture.componentInstance.canSave()).toBe(false);

    root.querySelector<HTMLButtonElement>('.reconcile-button')!.click();
    http.expectOne('/api/v1/admin/users/77').flush(successEnvelope(profile({ full_name: 'Maybe saved' })));
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainSave()).toBe(false);
    expect(root.querySelector<HTMLInputElement>('#user-name')?.value).toBe('Maybe saved');
    expect(root.textContent).toContain('Đã tải lại hồ sơ từ máy chủ.');
  });

  it('shows an error state for an unavailable user and keeps the AD-03 route', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/77').flush({
      success: false,
      businessCode: 'DESIGN_RESOURCE_NOT_FOUND',
      message: 'User not found.',
      data: null,
      meta: {},
      traceId: 'test-trace',
    }, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không thể tải hồ sơ người dùng');
    expect(root.querySelector('a[href="/admin/users/77"]')).not.toBeNull();
    expect(root.querySelector('button')).toBeNull();
  });

  it('does not request a profile when the route has no user ID', async () => {
    routeParams.next(convertToParamMap({}));
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Thiếu mã người dùng trên đường dẫn.');
    http.expectNone('/api/v1/admin/users/77');
    http.expectNone((candidate) => candidate.url === '/api/v1/admin/users');
  });

  it('shows a session error without calling #69 when no Admin session exists', async () => {
    const fixture = TestBed.createComponent(AD04Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.');
    http.expectNone((request) => request.url.startsWith('/api/v1/admin/users/'));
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

function profile(overrides: Partial<AdminUserProfile> = {}): AdminUserProfile {
  return {
    id: 77,
    full_name: 'User Name',
    email: 'user@example.test',
    role: 'MENTOR',
    avatar_url: 'https://media.example.test/avatar.png',
    phone: '0900000000',
    status: 'ACTIVE',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-11-01T00:00:00Z',
    ...overrides,
  };
}

function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'ok',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}

function updatedEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    ...successEnvelope(data),
    businessCode: 'DESIGN_RESOURCE_UPDATED',
  };
}
