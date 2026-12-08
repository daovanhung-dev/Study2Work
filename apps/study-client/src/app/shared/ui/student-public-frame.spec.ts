import { computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { StudentSessionProfile } from '../../core/auth/student-session.service';
import { StudentSessionService } from '../../core/auth/student-session.service';
import { StudentPublicFrame } from './student-public-frame';

describe('StudentPublicFrame', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('shows login and registration actions to a guest', async () => {
    await configureFrame(null);
    const fixture = TestBed.createComponent(StudentPublicFrame);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('a[href="/login"]')).toHaveLength(2);
    expect(root.querySelectorAll('a[href="/register"]')).toHaveLength(2);
    expect(root.querySelector('button.student-public-frame__logout')).toBeNull();
  });

  it('shows the signed-in learner account and returns to guest actions on logout', async () => {
    const { profile, logout } = await configureFrame({
      full_name: 'Nguyễn An',
      email: 'an@example.test',
      role: 'STUDENT',
    });
    const fixture = TestBed.createComponent(StudentPublicFrame);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Nguyễn An');
    expect(root.textContent).toContain('Học viên');
    expect(root.querySelectorAll('a[href="/student/profile"]')).toHaveLength(2);
    expect(root.querySelectorAll('a[href="/login"], a[href="/register"]')).toHaveLength(0);

    root.querySelector<HTMLButtonElement>('button.student-public-frame__logout')!.click();
    fixture.detectChanges();

    expect(logout).toHaveBeenCalledOnce();
    expect(profile()).toBeNull();
    expect(root.querySelectorAll('a[href="/login"]')).toHaveLength(2);
    expect(root.querySelectorAll('a[href="/register"]')).toHaveLength(2);
  });
});

async function configureFrame(initialProfile: StudentSessionProfile | null) {
  const profile = signal<StudentSessionProfile | null>(initialProfile);
  const logout = vi.fn(() => profile.set(null));
  await TestBed.configureTestingModule({
    imports: [StudentPublicFrame],
    providers: [
      provideRouter([]),
      {
        provide: StudentSessionService,
        useValue: {
          profile: profile.asReadonly(),
          isAuthenticated: computed(() => profile() !== null),
          endLocalSession: logout,
        },
      },
    ],
  }).compileComponents();
  return { profile, logout };
}
