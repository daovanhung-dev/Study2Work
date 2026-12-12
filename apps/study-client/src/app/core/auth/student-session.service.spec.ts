import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { StudentSessionService } from './student-session.service';
import { StudySessionTokenStore } from './study-session-token-store';
import type { ApiEnvelope } from '../http/api-envelope';

function authEnvelope(role = 'STUDENT', refreshToken = 'student-refresh-token'): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Signed in.',
    data: {
      full_name: 'Student Example',
      email: 'student@example.test',
      role,
      access_token: 'student-access-token',
      refresh_token: refreshToken,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_expires_in: 7200,
    },
    meta: {},
    traceId: 'trace-student',
  };
}

describe('StudentSessionService', () => {
  let http: HttpTestingController;
  let session: StudentSessionService;
  let tokenStore: StudySessionTokenStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    session = TestBed.inject(StudentSessionService);
    tokenStore = TestBed.inject(StudySessionTokenStore);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('stores only the refresh token after a Student login', async () => {
    const login = firstValueFrom(session.login('student@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope());
    await login;

    expect(session.isAuthenticated()).toBe(true);
    expect(tokenStore.read('STUDENT')?.refreshToken).toBe('student-refresh-token');
    expect(localStorage.getItem('study2work.student.session.v1')).not.toContain('student-access-token');
  });

  it('restores a Student session and persists the rotated refresh token', async () => {
    tokenStore.write('STUDENT', { refreshToken: 'persisted-student-refresh', sessionId: 'session-student' });
    const restore = session.restoreSession();
    await Promise.resolve();
    const request = http.expectOne('/api/v1/auth/refresh');
    expect(request.request.body).toEqual({ refresh_token: 'persisted-student-refresh' });
    request.flush(authEnvelope('STUDENT', 'rotated-student-refresh'));

    await expect(restore).resolves.toBe(true);
    expect(session.profile()?.full_name).toBe('Student Example');
    expect(tokenStore.read('STUDENT')).toEqual({
      refreshToken: 'rotated-student-refresh',
      sessionId: 'session-student',
    });
  });

  it('refreshes the Student token after an unauthorized response', async () => {
    tokenStore.write('STUDENT', { refreshToken: 'student-refresh-token', sessionId: 'session-student' });
    const restore = session.restoreSession();
    await Promise.resolve();
    http.expectOne('/api/v1/auth/refresh').flush(authEnvelope());
    await restore;

    const refresh = firstValueFrom(session.refreshAfterUnauthorized());
    await Promise.resolve();
    const request = http.expectOne('/api/v1/auth/refresh');
    request.flush(authEnvelope('STUDENT', 'second-student-refresh'));
    await expect(refresh).resolves.toBe('student-access-token');
    expect(tokenStore.read('STUDENT')?.refreshToken).toBe('second-student-refresh');
  });

  it('rejects a different role and clears the persisted session on sign out', async () => {
    const login = firstValueFrom(session.login('mentor@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope('MENTOR'));
    await expect(login).rejects.toMatchObject({ code: 'STUDENT_ROLE_REQUIRED' });

    tokenStore.write('STUDENT', { refreshToken: 'student-refresh-token', sessionId: 'session-student' });
    session.endLocalSession();
    expect(tokenStore.read('STUDENT')).toBeNull();
    expect(session.isAuthenticated()).toBe(false);
  });
});
