import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';

import { AdminSessionService } from '../../core/auth/admin-session.service';
import { MentorSessionService } from '../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../core/auth/student-session.service';
import { PublicSiteLayout } from './public-site-layout';

function createSessionMock(initial: { full_name: string; email: string; role: string } | null = null) {
  const profile = signal(initial);
  const authenticated = signal(initial !== null);
  return {
    profile: profile.asReadonly(),
    isAuthenticated: authenticated.asReadonly(),
    endLocalSession: vi.fn(() => {
      authenticated.set(false);
      profile.set(null);
    }),
  };
}

describe('PublicSiteLayout', () => {
  it('renders brand, 3 navigation links, and login/register buttons when logged out', async () => {
    await TestBed.configureTestingModule({
      imports: [PublicSiteLayout],
      providers: [
        provideRouter([]),
        { provide: StudentSessionService, useValue: createSessionMock(null) },
        { provide: MentorSessionService, useValue: createSessionMock(null) },
        { provide: AdminSessionService, useValue: createSessionMock(null) },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(PublicSiteLayout);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const navLinks = Array.from(el.querySelectorAll('.primary-nav a')).map((a) => ({
      text: a.textContent?.trim(),
      href: a.getAttribute('href'),
    }));
    expect(navLinks).toEqual([
      { text: 'Trang chủ', href: '/' },
      { text: 'Khóa học', href: '/courses' },
      { text: 'Tìm kiếm', href: '/courses/search' },
    ]);

    expect(el.querySelector('.account-actions .login-link')?.textContent?.trim()).toBe('Đăng nhập');
    expect(el.querySelector('.account-actions .register-link')?.textContent?.trim()).toBe('Đăng ký');
    expect(el.querySelector('.account-actions .account-profile')).toBeNull();
  });

  it('shows logged-in student name linking to /student and switches back on logout', async () => {
    const studentMock = createSessionMock({
      full_name: 'Hoang Xuan Long Student',
      email: 'student@study2work.edu.vn',
      role: 'STUDENT',
    });

    await TestBed.configureTestingModule({
      imports: [PublicSiteLayout],
      providers: [
        provideRouter([]),
        { provide: StudentSessionService, useValue: studentMock },
        { provide: MentorSessionService, useValue: createSessionMock(null) },
        { provide: AdminSessionService, useValue: createSessionMock(null) },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(PublicSiteLayout);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const profileLink = el.querySelector('.account-actions .account-profile') as HTMLAnchorElement | null;
    expect(profileLink).not.toBeNull();
    expect(profileLink?.getAttribute('href')).toBe('/student');
    expect(profileLink?.textContent).toContain('Hoang Xuan Long Student');
    expect(el.querySelector('.account-actions .login-link')).toBeNull();
    expect(el.querySelector('.account-actions .register-link')).toBeNull();

    const logoutBtn = el.querySelector('.account-actions .logout-button') as HTMLButtonElement | null;
    expect(logoutBtn).not.toBeNull();
    logoutBtn?.click();
    fixture.detectChanges();

    expect(studentMock.endLocalSession).toHaveBeenCalledTimes(1);
    expect(el.querySelector('.account-actions .login-link')?.textContent?.trim()).toBe('Đăng nhập');
  });

  it('shows mentor name linking to /mentor when mentor session is active', async () => {
    const mentorMock = createSessionMock({
      full_name: 'Nguyen Van Mentor',
      email: 'mentor@study2work.edu.vn',
      role: 'MENTOR',
    });

    await TestBed.configureTestingModule({
      imports: [PublicSiteLayout],
      providers: [
        provideRouter([]),
        { provide: StudentSessionService, useValue: createSessionMock(null) },
        { provide: MentorSessionService, useValue: mentorMock },
        { provide: AdminSessionService, useValue: createSessionMock(null) },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(PublicSiteLayout);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const profileLink = el.querySelector('.account-actions .account-profile') as HTMLAnchorElement | null;
    expect(profileLink?.getAttribute('href')).toBe('/mentor');
    expect(profileLink?.textContent).toContain('Nguyen Van Mentor');
  });
});
