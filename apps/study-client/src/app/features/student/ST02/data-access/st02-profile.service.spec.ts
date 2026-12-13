import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StudentApiService } from '../../../../core/http/student-api.service';
import { StudentSessionService } from '../../../../core/auth/student-session.service';
import { ST02ProfileService } from './st02-profile.service';

describe('ST02 profile single flight', () => {
  afterEach(() => TestBed.resetTestingModule());
  it('shares concurrent reads and performs a fresh read after completion', () => {
    const pending = new Subject();
    const api = { request: vi.fn(() => pending) };
    TestBed.configureTestingModule({
      providers: [
        { provide: StudentApiService, useValue: api },
        {
          provide: StudentSessionService,
          useValue: { profile: () => ({ email: 'qa@example.com', role: 'STUDENT' }) },
        },
      ],
    });
    const service = TestBed.inject(ST02ProfileService);
    const first = service.profile().subscribe();
    const second = service.profile().subscribe();
    expect(api.request).toHaveBeenCalledTimes(1);
    pending.complete();
    service.profile().subscribe();
    expect(api.request).toHaveBeenCalledTimes(2);
    first.unsubscribe();
    second.unsubscribe();
  });
  it('does not share a pending profile across different signed-in users', () => {
    let email = 'first@example.com';
    const api = { request: vi.fn(() => new Subject()) };
    TestBed.configureTestingModule({
      providers: [
        { provide: StudentApiService, useValue: api },
        {
          provide: StudentSessionService,
          useValue: { profile: () => ({ email, role: 'STUDENT' }) },
        },
      ],
    });
    const service = TestBed.inject(ST02ProfileService);
    const first = service.profile().subscribe();
    email = 'second@example.com';
    const second = service.profile().subscribe();
    expect(api.request).toHaveBeenCalledTimes(2);
    first.unsubscribe();
    second.unsubscribe();
  });
});
