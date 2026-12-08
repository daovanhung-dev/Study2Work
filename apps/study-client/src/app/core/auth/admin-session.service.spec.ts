import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from './admin-session.service';
import type { ApiEnvelope } from '../http/api-envelope';

function authEnvelope(role = 'ADMIN'): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Signed in.',
    data: {
      full_name: 'Admin Example',
      email: 'admin@example.test',
      role,
      access_token: 'admin-access-token',
      refresh_token: 'admin-refresh-token',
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

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    session = TestBed.inject(AdminSessionService);
  });

  afterEach(() => http.verify());

  it('accepts an Admin login and returns its protected access token', async () => {
    const login = firstValueFrom(session.login('admin@example.test', 'password'));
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
    await expect(firstValueFrom(session.getAdminAccessToken())).resolves.toBe('admin-access-token');
  });

  it('rejects non-Admin roles and exposes no protected access token', async () => {
    const login = firstValueFrom(session.login('student@example.test', 'password'));
    http.expectOne('/api/v1/auth/login').flush(authEnvelope('STUDENT'));
    await expect(login).rejects.toMatchObject({ code: 'ADMIN_ROLE_REQUIRED' });

    expect(session.isAuthenticated()).toBe(false);
    expect(session.profile()).toBeNull();
    await expect(firstValueFrom(session.getAdminAccessToken())).rejects.toMatchObject({
      code: 'LOGIN_REQUIRED',
    });
    http.expectNone('/api/v1/auth/refresh');
  });
});
