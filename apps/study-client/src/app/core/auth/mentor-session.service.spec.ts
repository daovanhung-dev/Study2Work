import { firstValueFrom } from 'rxjs';

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { MentorSessionService } from './mentor-session.service';
import { StudySessionTokenStore } from './study-session-token-store';
import { STUDY_SERVER_APIS } from '../constant/api.constants';
import type { ApiEnvelope } from '../http/api-envelope';
import { MentorApiService } from '../http/mentor-api.service';

function authEnvelope(role = 'MENTOR', refreshToken = 'mentor-refresh-token'): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Signed in.',
    data: {
      full_name: 'Mentor Example',
      email: 'mentor@example.test',
      role,
      access_token: 'mentor-access-token',
      refresh_token: refreshToken,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_expires_in: 7200,
    },
    meta: {},
    traceId: 'trace-mentor',
  };
}

describe('MentorSessionService', () => {
  let http: HttpTestingController;
  let session: MentorSessionService;
  let api: MentorApiService;
  let tokenStore: StudySessionTokenStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    session = TestBed.inject(MentorSessionService);
    api = TestBed.inject(MentorApiService);
    tokenStore = TestBed.inject(StudySessionTokenStore);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('accepts a Mentor login and attaches its Bearer token to protected API requests', async () => {
    const login = firstValueFrom(session.login('mentor@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope());
    await login;
    expect(session.isAuthenticated()).toBe(true);
    expect(session.profile()?.full_name).toBe('Mentor Example');
    expect(tokenStore.read('MENTOR')?.refreshToken).toBe('mentor-refresh-token');
    expect(localStorage.getItem('study2work.mentor.session.v1')).not.toContain('mentor-access-token');

    const request = firstValueFrom(api.request(STUDY_SERVER_APIS.API_046));
    const protectedRequest = http.expectOne('/api/v1/mentor/courses');
    expect(protectedRequest.request.headers.get('Authorization')).toBe('Bearer mentor-access-token');
    protectedRequest.flush({ success: true, businessCode: 'OK', message: 'OK', data: {}, meta: {}, traceId: 'trace' });
    await request;
  });

  it('rejects a non-Mentor role and sends no protected request without a session', async () => {
    const login = firstValueFrom(session.login('student@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope('STUDENT'));
    await expect(login).rejects.toMatchObject({ code: 'MENTOR_ROLE_REQUIRED' });
    expect(session.isAuthenticated()).toBe(false);

    const protectedCall = firstValueFrom(api.request(STUDY_SERVER_APIS.API_046));
    await expect(protectedCall).rejects.toMatchObject({ code: 'LOGIN_REQUIRED' });
    http.expectNone('/api/v1/mentor/courses');
  });

  it('clears the local session after a protected API returns 401', async () => {
    const login = firstValueFrom(session.login('mentor@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope());
    await login;

    const request = firstValueFrom(api.request(STUDY_SERVER_APIS.API_046));
    http.expectOne('/api/v1/mentor/courses').flush(
      { success: false, businessCode: 'DESIGN_AUTHENTICATION_REQUIRED', message: 'Expired.', data: null, meta: {}, traceId: 'trace' },
      { status: 401, statusText: 'Unauthorized' },
    );
    await expect(request).rejects.toMatchObject({ status: 401 });
    expect(session.isAuthenticated()).toBe(false);
    expect(tokenStore.read('MENTOR')).toBeNull();
  });

  it('restores a Mentor session using its stored refresh token', async () => {
    tokenStore.write('MENTOR', { refreshToken: 'persisted-mentor-refresh', sessionId: 'session-mentor' });
    const restore = session.restoreSession();
    await Promise.resolve();
    const request = http.expectOne('/api/v1/auth/refresh');
    expect(request.request.body).toEqual({ refresh_token: 'persisted-mentor-refresh' });
    request.flush(authEnvelope('MENTOR', 'rotated-mentor-refresh'));

    await expect(restore).resolves.toBe(true);
    expect(session.isAuthenticated()).toBe(true);
    expect(tokenStore.read('MENTOR')).toEqual({
      refreshToken: 'rotated-mentor-refresh',
      sessionId: 'session-mentor',
    });
  });
});
