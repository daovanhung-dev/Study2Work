import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, firstValueFrom, from, of, switchMap, throwError, timeout } from 'rxjs';

import { STUDY_SERVER_APIS } from '../constant/api.constants';
import { StudySessionTokenStore } from './study-session-token-store';
import { StudyApiService } from '../http/study-api.service';
import type { ApiEnvelope } from '../http/api-envelope';

export interface StudentSessionProfile {
  readonly full_name: string;
  readonly email: string;
  readonly role: string;
}

export type StudentSessionErrorCode =
  | 'STUDENT_ROLE_REQUIRED'
  | 'INVALID_AUTH_RESPONSE'
  | 'LOGIN_REQUIRED';

export class StudentSessionError extends Error {
  constructor(readonly code: StudentSessionErrorCode) {
    super(code);
    this.name = 'StudentSessionError';
  }
}

interface AuthPayload extends StudentSessionProfile {
  readonly access_token: string;
  readonly refresh_token: string;
  readonly token_type: string;
  readonly expires_in: number;
  readonly refresh_expires_in: number;
}

@Injectable({ providedIn: 'root' })
export class StudentSessionService {
  private readonly studyApi = inject(StudyApiService);
  private readonly tokenStore = inject(StudySessionTokenStore);
  private readonly profileState = signal<StudentSessionProfile | null>(null);
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private sessionId: string | null = null;
  private accessTokenExpiresAt = 0;
  private refreshPromise: Promise<string> | null = null;

  readonly profile = this.profileState.asReadonly();
  readonly restoreError = signal(false);
  readonly persistenceWarning = signal(false);
  readonly isAuthenticated = computed(() => {
    const profile = this.profileState();
    return !!this.accessToken && profile !== null && isStudentRole(profile.role);
  });

  constructor() {
    this.tokenStore.observe('STUDENT', (stored) => {
      if (!stored) {
        this.clearMemoryState();
        return;
      }
      if (stored.sessionId === this.sessionId) {
        this.refreshToken = stored.refreshToken;
        return;
      }
      this.clearMemoryState();
      void this.restoreSession();
    });
  }

  login(email: string, password: string): Observable<void> {
    return this.studyApi
      .request<unknown>(STUDY_SERVER_APIS.API_003, { body: { email, password } })
      .pipe(
        switchMap((envelope) => from(this.tokenStore.withRefreshLock('STUDENT', async () => {
          this.acceptEnvelope(envelope, 'login', this.tokenStore.createSessionId());
        }))),
      );
  }

  acceptLoginEnvelope(envelope: ApiEnvelope<unknown>): void {
    this.acceptEnvelope(envelope, 'login', this.tokenStore.createSessionId());
  }

  getStudentAccessToken(): Observable<string> {
    if (!this.isAuthenticated() || !this.accessToken || !this.refreshToken) {
      return throwError(() => new StudentSessionError('LOGIN_REQUIRED'));
    }

    if (Date.now() < this.accessTokenExpiresAt) {
      return of(this.accessToken);
    }

    return this.refreshAccessToken();
  }

  /** Refresh after a protected Student request returns 401. */
  refreshAfterUnauthorized(): Observable<string> {
    if (!this.isAuthenticated() || !this.refreshToken) {
      this.endLocalSession();
      return throwError(() => new StudentSessionError('LOGIN_REQUIRED'));
    }
    return this.refreshAccessToken();
  }

  restoreSession(): Promise<boolean> {
    this.restoreError.set(false);
    if (!this.tokenStore.read('STUDENT')) return Promise.resolve(false);

    return firstValueFrom(this.refreshAccessToken())
      .then(() => this.isAuthenticated())
      .catch((error: unknown) => {
        if (isTerminalRefreshError(error)) {
          this.endLocalSession();
        } else {
          this.restoreError.set(true);
        }
        return false;
      });
  }

  endLocalSession(): void {
    this.tokenStore.clear('STUDENT');
    this.clearMemoryState();
  }

  private clearMemoryState(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.sessionId = null;
    this.accessTokenExpiresAt = 0;
    this.refreshPromise = null;
    this.profileState.set(null);
    this.restoreError.set(false);
    this.persistenceWarning.set(false);
  }

  private refreshAccessToken(): Observable<string> {
    if (!this.refreshPromise) {
      let pending: Promise<string>;
      pending = this.tokenStore.withRefreshLock('STUDENT', async () => {
        const stored = this.tokenStore.read('STUDENT');
        if (!stored) {
          this.clearMemoryState();
          throw new StudentSessionError('LOGIN_REQUIRED');
        }

        try {
          const envelope = await firstValueFrom(
            this.studyApi
              .request<unknown>(STUDY_SERVER_APIS.API_003_REFRESH, {
                body: { refresh_token: stored.refreshToken },
              })
              .pipe(timeout({ first: 10_000 })),
          );
          this.acceptEnvelope(envelope, 'refresh', stored.sessionId);
          if (!this.accessToken || !this.isAuthenticated()) {
            throw new StudentSessionError('LOGIN_REQUIRED');
          }
          return this.accessToken;
        } catch (error) {
          if (isTerminalRefreshError(error)) this.endLocalSession();
          throw error;
        }
      }).finally(() => {
        if (this.refreshPromise === pending) this.refreshPromise = null;
      });
      this.refreshPromise = pending;
    }
    return from(this.refreshPromise);
  }

  private acceptEnvelope(
    envelope: ApiEnvelope<unknown>,
    source: 'login' | 'refresh',
    sessionId: string,
  ): void {
    const payload = envelope.success ? parseAuthPayload(envelope.data) : null;
    if (!payload) {
      if (source === 'refresh') this.endLocalSession();
      throw new StudentSessionError('INVALID_AUTH_RESPONSE');
    }
    if (!isStudentRole(payload.role)) {
      if (source === 'refresh') this.endLocalSession();
      throw new StudentSessionError('STUDENT_ROLE_REQUIRED');
    }

    this.accessToken = payload.access_token;
    this.refreshToken = payload.refresh_token;
    this.sessionId = sessionId;
    this.accessTokenExpiresAt = Date.now() + payload.expires_in * 1000;
    this.profileState.set({
      full_name: payload.full_name,
      email: payload.email,
      role: payload.role,
    });
    this.restoreError.set(false);
    this.persistenceWarning.set(
      !this.tokenStore.write('STUDENT', { refreshToken: payload.refresh_token, sessionId }),
    );
  }
}

function parseAuthPayload(value: unknown): AuthPayload | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate['full_name'] !== 'string'
    || typeof candidate['email'] !== 'string'
    || typeof candidate['role'] !== 'string'
    || typeof candidate['access_token'] !== 'string'
    || !candidate['access_token']
    || typeof candidate['refresh_token'] !== 'string'
    || !candidate['refresh_token']
    || typeof candidate['token_type'] !== 'string'
    || candidate['token_type'].toLowerCase() !== 'bearer'
    || typeof candidate['expires_in'] !== 'number'
    || candidate['expires_in'] <= 0
    || typeof candidate['refresh_expires_in'] !== 'number'
    || candidate['refresh_expires_in'] <= 0
  ) {
    return null;
  }

  return candidate as unknown as AuthPayload;
}

function isStudentRole(role: string): boolean {
  return role.trim().toUpperCase() === 'STUDENT';
}

function isTerminalRefreshError(error: unknown): boolean {
  return error instanceof StudentSessionError
    || (error instanceof HttpErrorResponse && (error.status === 401 || error.status === 403));
}
