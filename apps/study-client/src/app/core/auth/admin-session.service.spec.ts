import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from './admin-session.service';
import { StudySessionTokenStore } from './study-session-token-store';
import type { ApiEnvelope } from '../http/api-envelope';

function authEnvelope(role = 'ADMIN', refreshToken = 'admin-refresh-token'): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Signed in.',
    data: {
      full_name: 'Admin Example',
      email: 'admin@example.test',
      role,
      access_token: 'admin-access-token',
      refresh_token: refreshToken,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_expires_in: 7200,
    },
    meta: {},
    traceId: 'trace-admin',
  };
}

describe('AdminSessionService', () => {
  let http: HttpTestingController;
  let session: AdminSessionService;
  let tokenStore: StudySessionTokenStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    session = TestBed.inject(AdminSessionService);
    tokenStore = TestBed.inject(StudySessionTokenStore);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('accepts an Admin login and returns its protected access token', async () => {
    const login = firstValueFrom(session.login('admin@example.test', 'password'));
    await Promise.resolve();
    const request = http.expectOne('/api/v1/auth/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: 'admin@example.test', password: 'password' });
    request.flush(authEnvelope());
    await login;

    expect(session.isAuthenticated()).toBe(true);
    expect(session.profile()).toEqual({
      full_name: 'Admin Example',
      email: 'admin@example.test',
      role: 'ADMIN',
    });
    expect(tokenStore.read('ADMIN')).toMatchObject({
      refreshToken: 'admin-refresh-token',
    });
    expect(localStorage.getItem('study2work.admin.session.v1')).not.toContain('admin-access-token');
    await expect(firstValueFrom(session.getAdminAccessToken())).resolves.toBe('admin-access-token');
  });

  it('rejects non-Admin roles and exposes no protected access token', async () => {
    const login = firstValueFrom(session.login('student@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope('STUDENT'));
    await expect(login).rejects.toMatchObject({ code: 'ADMIN_ROLE_REQUIRED' });

    expect(session.isAuthenticated()).toBe(false);
    expect(session.profile()).toBeNull();
    await expect(firstValueFrom(session.getAdminAccessToken())).rejects.toMatchObject({
      code: 'LOGIN_REQUIRED',
    });
    http.expectNone('/api/v1/auth/refresh');
  });

  it('restores an Admin session through refresh and saves the rotated refresh token', async () => {
    tokenStore.write('ADMIN', { refreshToken: 'persisted-admin-refresh', sessionId: 'session-admin' });
    const restore = session.restoreSession();
    await Promise.resolve();

    const request = http.expectOne('/api/v1/auth/refresh');
    expect(request.request.body).toEqual({ refresh_token: 'persisted-admin-refresh' });
    request.flush(authEnvelope('ADMIN', 'rotated-admin-refresh'));

    await expect(restore).resolves.toBe(true);
    expect(session.isAuthenticated()).toBe(true);
    expect(tokenStore.read('ADMIN')).toEqual({
      refreshToken: 'rotated-admin-refresh',
      sessionId: 'session-admin',
    });
    expect(localStorage.getItem('study2work.admin.session.v1')).not.toContain('admin-access-token');
  });

  it('restores a session created in another tab when its role storage changes', async () => {
    const stored = { refreshToken: 'other-tab-refresh', sessionId: 'other-tab-session' };
    tokenStore.write('ADMIN', stored);
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'study2work.admin.session.v1',
      newValue: JSON.stringify(stored),
    }));
    await Promise.resolve();

    const request = http.expectOne('/api/v1/auth/refresh');
    expect(request.request.body).toEqual({ refresh_token: 'other-tab-refresh' });
    request.flush(authEnvelope('ADMIN', 'rotated-other-tab-refresh'));

    await Promise.resolve();
    expect(session.isAuthenticated()).toBe(true);
    expect(tokenStore.read('ADMIN')).toEqual({
      refreshToken: 'rotated-other-tab-refresh',
      sessionId: 'other-tab-session',
    });
  });

  it('serializes refresh-token operations for one role', async () => {
    const events: string[] = [];
    let releaseFirst!: () => void;
    const firstGate = new Promise<void>((resolve) => {
      releaseFirst = resolve;
    });
    let markFirstStarted!: () => void;
    const firstStarted = new Promise<void>((resolve) => {
      markFirstStarted = resolve;
    });

    const first = tokenStore.withRefreshLock('ADMIN', async () => {
      events.push('first-start');
      markFirstStarted();
      await firstGate;
      events.push('first-end');
    });
    await firstStarted;
    const second = tokenStore.withRefreshLock('ADMIN', async () => {
      events.push('second-start');
    });
    await Promise.resolve();

    expect(events).toEqual(['first-start']);
    releaseFirst();
    await Promise.all([first, second]);
    expect(events).toEqual(['first-start', 'first-end', 'second-start']);
  });

  it('keeps the stored refresh token after a temporary restore failure and exposes retry state', async () => {
    tokenStore.write('ADMIN', { refreshToken: 'persisted-admin-refresh', sessionId: 'session-admin' });
    const restore = session.restoreSession();
    await Promise.resolve();
    http.expectOne('/api/v1/auth/refresh').flush(
      { success: false, businessCode: 'DESIGN_INTERNAL_ERROR', message: 'Retry.', data: null, meta: {}, traceId: 'trace' },
      { status: 500, statusText: 'Server Error' },
    );

    await expect(restore).resolves.toBe(false);
    expect(session.restoreError()).toBe(true);
    expect(tokenStore.read('ADMIN')?.refreshToken).toBe('persisted-admin-refresh');
  });

  it('clears a stored refresh token after the server rejects it', async () => {
    tokenStore.write('ADMIN', { refreshToken: 'expired-admin-refresh', sessionId: 'session-admin' });
    const restore = session.restoreSession();
    await Promise.resolve();
    http.expectOne('/api/v1/auth/refresh').flush(
      { success: false, businessCode: 'DESIGN_AUTHENTICATION_REQUIRED', message: 'Expired.', data: null, meta: {}, traceId: 'trace' },
      { status: 401, statusText: 'Unauthorized' },
    );

    await expect(restore).resolves.toBe(false);
    expect(tokenStore.read('ADMIN')).toBeNull();
    expect(session.isAuthenticated()).toBe(false);
  });

  it('clears the role-scoped refresh token on sign out', async () => {
    const login = firstValueFrom(session.login('admin@example.test', 'password'));
    await Promise.resolve();
    http.expectOne('/api/v1/auth/login').flush(authEnvelope());
    await login;

    session.endLocalSession();

    expect(tokenStore.read('ADMIN')).toBeNull();
    expect(session.isAuthenticated()).toBe(false);
  });
});
