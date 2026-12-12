import { Injectable } from '@angular/core';

export type StudySessionRole = 'ADMIN' | 'STUDENT' | 'MENTOR';

export interface StoredStudySession {
  readonly refreshToken: string;
  readonly sessionId: string;
}

@Injectable({ providedIn: 'root' })
export class StudySessionTokenStore {
  private readonly localLocks = new Map<StudySessionRole, Promise<void>>();
  private readonly storageKeys: Readonly<Record<StudySessionRole, string>> = {
    ADMIN: 'study2work.admin.session.v1',
    STUDENT: 'study2work.student.session.v1',
    MENTOR: 'study2work.mentor.session.v1',
  };

  read(role: StudySessionRole): StoredStudySession | null {
    try {
      const raw = localStorage.getItem(this.storageKeys[role]);
      if (!raw) return null;

      const value: unknown = JSON.parse(raw);
      if (!isStoredStudySession(value)) {
        localStorage.removeItem(this.storageKeys[role]);
        return null;
      }
      return value;
    } catch {
      return null;
    }
  }

  write(role: StudySessionRole, value: StoredStudySession): boolean {
    try {
      localStorage.setItem(this.storageKeys[role], JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  clear(role: StudySessionRole): void {
    try {
      localStorage.removeItem(this.storageKeys[role]);
    } catch {
      // Keep local sign-out working when browser storage is unavailable.
    }
  }

  createSessionId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  observe(role: StudySessionRole, onChange: (value: StoredStudySession | null) => void): () => void {
    if (typeof window === 'undefined') return () => undefined;

    const key = this.storageKeys[role];
    const listener = (event: StorageEvent): void => {
      if (event.key === key || event.key === null) {
        onChange(this.read(role));
      }
    };
    window.addEventListener('storage', listener);
    return () => window.removeEventListener('storage', listener);
  }

  withRefreshLock<T>(role: StudySessionRole, work: () => Promise<T>): Promise<T> {
    const locks = typeof navigator === 'undefined' ? undefined : navigator.locks;
    if (locks) {
      return locks.request(`study2work-refresh-${role.toLowerCase()}`, { mode: 'exclusive' }, work);
    }
    return this.withLocalRefreshLock(role, work);
  }

  withAllRoleLocks<T>(work: () => Promise<T>): Promise<T> {
    const roles: readonly StudySessionRole[] = ['ADMIN', 'STUDENT', 'MENTOR'];
    const acquire = (index: number): Promise<T> =>
      index >= roles.length
        ? work()
        : this.withRefreshLock(roles[index], () => acquire(index + 1));
    return acquire(0);
  }

  private async withLocalRefreshLock<T>(role: StudySessionRole, work: () => Promise<T>): Promise<T> {
    const previous = this.localLocks.get(role) ?? Promise.resolve();
    let release = (): void => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const queued = previous.then(() => gate);
    this.localLocks.set(role, queued);
    await previous;

    try {
      return await work();
    } finally {
      release();
      if (this.localLocks.get(role) === queued) {
        this.localLocks.delete(role);
      }
    }
  }
}

function isStoredStudySession(value: unknown): value is StoredStudySession {
  return typeof value === 'object'
    && value !== null
    && typeof (value as Record<string, unknown>)['refreshToken'] === 'string'
    && !!(value as Record<string, unknown>)['refreshToken']
    && typeof (value as Record<string, unknown>)['sessionId'] === 'string'
    && !!(value as Record<string, unknown>)['sessionId'];
}
