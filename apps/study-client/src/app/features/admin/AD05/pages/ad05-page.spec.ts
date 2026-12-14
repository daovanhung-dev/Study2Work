import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminUserProfile } from '../../admin-api.models';
import { AD05Page } from './ad05-page';

describe('AD05Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ userId: '9007199254740993' }));
    await TestBed.configureTestingModule({
      imports: [AD05Page],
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

  it('loads #69 with the exact route ID and renders the selected account context', async () => {
    await signIn();
    const fixture = await createLoadedPage(profile());
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('User Name');
    expect(root.textContent).toContain('user@example.test');
    expect(root.textContent).toContain('Đang hoạt động');
    expect(root.textContent).toContain('MENTOR');
    expect(root.textContent).toContain('9007199254740993');
    expect(root.textContent).toContain('thu hồi refresh token');
    expect(root.textContent).toContain('API hiện không nhận lý do thao tác');
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('.action-option')];
    expect(buttons.map((button) => button.disabled)).toEqual([false, true, false]);
    http.expectNone((candidate) => candidate.method !== 'GET');
  });

  it('requires confirmation before suspending and displays the #71 result', async () => {
    await signIn();
    const fixture = await createLoadedPage(profile());
    const root = fixture.nativeElement as HTMLElement;
    [...root.querySelectorAll<HTMLButtonElement>('.action-option')].find((button) => button.textContent?.includes('Khóa tài khoản'))!.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Xác nhận khóa tài khoản');
    http.expectNone((request) => request.method === 'PATCH');

    root.querySelector<HTMLButtonElement>('.confirm-button')!.click();
    const request = http.expectOne({ url: '/api/v1/admin/users/9007199254740993/status', method: 'PATCH' });
    expect(request.request.body).toEqual({ status: 'SUSPENDED' });
    request.flush(updatedEnvelope(profile({ status: 'SUSPENDED' })));
    fixture.detectChanges();

    expect(fixture.componentInstance.currentUser()?.status).toBe('SUSPENDED');
    expect(root.textContent).toContain('Đã tạm khóa tài khoản và thu hồi refresh token còn hiệu lực.');
    expect([...root.querySelectorAll<HTMLButtonElement>('.action-option')].map((button) => button.disabled)).toEqual([true, false, false]);
  });

  it('soft-deletes only after explicit confirmation through #72', async () => {
    await signIn();
    const fixture = await createLoadedPage(profile());
    const root = fixture.nativeElement as HTMLElement;
    [...root.querySelectorAll<HTMLButtonElement>('.action-option')].find((button) => button.textContent?.includes('Đánh dấu xóa'))!.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Xác nhận đánh dấu xóa');
    http.expectNone((request) => request.method === 'DELETE');

    root.querySelector<HTMLButtonElement>('.confirm-button')!.click();
    http.expectOne({ url: '/api/v1/admin/users/9007199254740993', method: 'DELETE' }).flush({
      success: true,
      businessCode: 'DESIGN_RESOURCE_DELETED',
      message: 'User deleted.',
      data: { id: 77, status: 'deleted', deleted_at: '2026-12-14T00:00:00Z' },
      meta: {},
      traceId: 'test-delete',
    });
    fixture.detectChanges();

    expect(fixture.componentInstance.currentUser()?.status).toBe('DELETED');
    expect(root.textContent).toContain('Đã đánh dấu xóa tài khoản. Dữ liệu liên quan được giữ lại.');
    expect([...root.querySelectorAll<HTMLButtonElement>('.action-option:not(.action-option--retry)')].every((button) => button.disabled)).toBe(true);
  });

  it('prevents duplicate mutations until a failed write is reconciled', async () => {
    await signIn();
    const fixture = await createLoadedPage(profile());
    const root = fixture.nativeElement as HTMLElement;
    [...root.querySelectorAll<HTMLButtonElement>('.action-option')].find((button) => button.textContent?.includes('Khóa tài khoản'))!.click();
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.confirm-button')!.click();
    http.expectOne({ url: '/api/v1/admin/users/9007199254740993/status', method: 'PATCH' }).flush(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainMutation()).toBe(true);
    expect([...root.querySelectorAll<HTMLButtonElement>('.action-option:not(.action-option--retry)')].every((button) => button.disabled)).toBe(true);

    [...root.querySelectorAll<HTMLButtonElement>('button')].find((button) => button.textContent?.includes('Tải lại dữ liệu để đối soát'))!.click();
    http.expectOne({ url: '/api/v1/admin/users/9007199254740993', method: 'GET' }).flush(successEnvelope(profile({ status: 'SUSPENDED' })));
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainMutation()).toBe(false);
    expect(fixture.componentInstance.currentUser()?.status).toBe('SUSPENDED');
  });

  it('shows a safe not-found state and preserves the detail route', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD05Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/9007199254740993').flush({}, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không thể tải hồ sơ người dùng');
    expect(root.querySelector('a[href="/admin/users/9007199254740993"]')).not.toBeNull();
    expect(root.querySelector('.action-option')).toBeNull();
  });

  it('does not call #69 for an invalid route ID', async () => {
    routeParams.next(convertToParamMap({ userId: '9223372036854775808' }));
    const fixture = TestBed.createComponent(AD05Page);
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Mã người dùng không hợp lệ.');
    http.expectNone((request) => request.url.startsWith('/api/v1/admin/users/'));
  });

  async function createLoadedPage(user: AdminUserProfile) {
    const fixture = TestBed.createComponent(AD05Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/users/9007199254740993').flush(successEnvelope(user));
    fixture.detectChanges();
    return fixture;
  }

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
    avatar_url: null,
    phone: '0900000000',
    status: 'ACTIVE',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-11-01T00:00:00Z',
    ...overrides,
  };
}

function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return envelope(data, 'DESIGN_RESOURCE_RETRIEVED');
}

function updatedEnvelope<T>(data: T): ApiEnvelope<T> {
  return envelope(data, 'DESIGN_RESOURCE_UPDATED');
}

function envelope<T>(data: T, businessCode: string): ApiEnvelope<T> {
  return {
    success: true,
    businessCode,
    message: 'ok',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}
