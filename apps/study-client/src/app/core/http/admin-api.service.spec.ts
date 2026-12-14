import { HttpErrorResponse, HttpParams, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AdminSessionService } from '../auth/admin-session.service';
import { STUDY_SERVER_APIS } from '../constant/api.constants';
import type { ApiEnvelope } from './api-envelope';
import { AdminApiService } from './admin-api.service';

interface TestAuthPayload {
  full_name: string;
  email: string;
  role: string;
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  refresh_expires_in: number;
}

describe('AdminSessionService and AdminApiService', () => {
  let session: AdminSessionService;
  let adminApi: AdminApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    session = TestBed.inject(AdminSessionService);
    adminApi = TestBed.inject(AdminApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    vi.useRealTimers();
  });

  it('sends the exact login body and accepts an Admin source profile in memory', async () => {
    const login = firstValueFrom(session.login('admin@example.test', '  exact password  '));
    const request = http.expectOne('/api/v1/auth/login');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      email: 'admin@example.test',
      password: '  exact password  ',
    });
    expect(request.request.headers.has('Authorization')).toBe(false);

    request.flush(successEnvelope(adminPayload()));
    await expect(login).resolves.toBeUndefined();
    expect(session.profile()).toEqual({
      full_name: 'Admin User',
      email: 'admin@example.test',
      role: 'ADMIN',
    });
    expect(session.isAuthenticated()).toBe(true);
  });

  it('rejects a valid login whose returned role is not Admin without keeping its token', async () => {
    const login = firstValueFrom(session.login('student@example.test', 'password'));
    http.expectOne('/api/v1/auth/login').flush(successEnvelope(adminPayload({ role: 'STUDENT' })));

    await expect(login).rejects.toMatchObject({
      code: 'ADMIN_ROLE_REQUIRED',
    });
    expect(session.profile()).toBeNull();
    expect(session.isAuthenticated()).toBe(false);
    http.expectNone('/api/v1/auth/refresh');
  });

  it('rotates refresh credentials only after the locally tracked access token expires', async () => {
    vi.useFakeTimers();
    const login = firstValueFrom(session.login('admin@example.test', 'password'));
    http.expectOne('/api/v1/auth/login').flush(successEnvelope(adminPayload({ expires_in: 1 })));
    await login;
    vi.advanceTimersByTime(1001);

    const token = firstValueFrom(session.getAdminAccessToken());
    await vi.waitFor(() => {
      const requests = http.match('/api/v1/auth/refresh');
      expect(requests).toHaveLength(1);
      const refresh = requests[0];
      if (!refresh) return;
      expect(refresh.request.method).toBe('POST');
      expect(refresh.request.body).toEqual({ refresh_token: 'refresh-token-1' });
      refresh.flush(successEnvelope(adminPayload({
        access_token: 'access-token-2',
        refresh_token: 'refresh-token-2',
        expires_in: 60,
      })));
    });

    await expect(token).resolves.toBe('access-token-2');
    expect(session.isAuthenticated()).toBe(true);
  });

  it('adds Bearer authorization and forwards exact filters for a protected read', async () => {
    await signIn(session, http);
    const response = firstValueFrom(
      adminApi.get<{ items: unknown[] }>(STUDY_SERVER_APIS.API_068, {
        params: new HttpParams()
          .set('keyword', 'mai@example.test')
          .set('role', 'MENTOR')
          .set('page', '2'),
      }),
    );

    const request = http.expectOne((candidate) =>
      candidate.url === '/api/v1/admin/users'
      && candidate.params.get('keyword') === 'mai@example.test'
      && candidate.params.get('role') === 'MENTOR'
      && candidate.params.get('page') === '2',
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({ items: [] }));
    await expect(response).resolves.toMatchObject({ data: { items: [] } });
  });

  it('preserves the HTTP status for a protected Admin write', async () => {
    await signIn(session, http);
    const body = { recipients: [2001], title: 'Notice', content: 'Text', channels: ['PUSH'] };
    const response = firstValueFrom(adminApi.postWithResponse(
      STUDY_SERVER_APIS.API_093,
      { body },
    ));

    const request = http.expectOne('/api/v1/admin/notifications');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(body);
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({ id: 1 }), { status: 202, statusText: 'Accepted' });
    await expect(response).resolves.toMatchObject({
      status: 202,
      body: { data: { id: 1 } },
    });
  });

  it('sends authenticated moderation PATCH requests with the supplied reason', async () => {
    await signIn(session, http);
    const body = { action: 'HIDE', reason: 'Repeated harassment' };
    const response = firstValueFrom(adminApi.patch(STUDY_SERVER_APIS.API_099, {
      pathParams: { discussion_id: '701' },
      body,
    }));

    const request = http.expectOne('/api/v1/admin/discussions/701/moderate');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual(body);
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({ id: 701 }));
    await expect(response).resolves.toMatchObject({ data: { id: 701 } });
  });

  it('sends authenticated bodyless Admin DELETE requests', async () => {
    await signIn(session, http);
    const response = firstValueFrom(adminApi.delete(STUDY_SERVER_APIS.API_100, {
      pathParams: { discussion_id: '701' },
    }));

    const request = http.expectOne('/api/v1/admin/discussions/701');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toBeNull();
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({ id: 701, status: 'deleted' }));
    await expect(response).resolves.toMatchObject({ data: { status: 'deleted' } });
  });

  it('rejects PATCH and DELETE requests when the descriptor method does not match', () => {
    expect(() => adminApi.patch(STUDY_SERVER_APIS.API_098)).toThrow(/WIRED PATCH/);
    expect(() => adminApi.delete(STUDY_SERVER_APIS.API_098)).toThrow(/WIRED DELETE/);
    http.expectNone((request) => request.url.startsWith('/api/v1'));
  });

  it('does not issue unauthenticated reads and clears the local session on a protected 401', async () => {
    const withoutSession = firstValueFrom(adminApi.get(STUDY_SERVER_APIS.API_068));
    await expect(withoutSession).rejects.toMatchObject({ code: 'LOGIN_REQUIRED' });
    http.expectNone('/api/v1/admin/users');

    await signIn(session, http);
    const rejectedRead = firstValueFrom(adminApi.get(STUDY_SERVER_APIS.API_068));
    http.expectOne('/api/v1/admin/users').flush({}, { status: 401, statusText: 'Unauthorized' });
    await expect(rejectedRead).rejects.toBeInstanceOf(HttpErrorResponse);
    expect(session.isAuthenticated()).toBe(false);
  });

  it('rejects writes through the Admin read-only API client before sending HTTP', () => {
    expect(() => adminApi.get(STUDY_SERVER_APIS.API_071)).toThrow(/WIRED GET/);
    http.expectNone((request) => request.url.startsWith('/api/v1'));
  });
});

function adminPayload(overrides: Partial<TestAuthPayload> = {}): TestAuthPayload {
  return {
    full_name: 'Admin User',
    email: 'admin@example.test',
    role: 'ADMIN',
    access_token: 'access-token-1',
    refresh_token: 'refresh-token-1',
    token_type: 'bearer',
    expires_in: 60,
    refresh_expires_in: 3600,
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

async function signIn(session: AdminSessionService, http: HttpTestingController): Promise<void> {
  const login = firstValueFrom(session.login('admin@example.test', 'password'));
  http.expectOne('/api/v1/auth/login').flush(successEnvelope(adminPayload()));
  await login;
}
