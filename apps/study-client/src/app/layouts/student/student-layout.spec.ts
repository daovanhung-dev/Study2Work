import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it, vi } from 'vitest';

import { StudentSessionService } from '../../core/auth/student-session.service';
import { StudentLayout } from './student-layout';

@Component({ standalone: true, template: '<p>Dummy student screen</p>' })
class DummyStudentScreen {}

function createMockSession() {
  return {
    isAuthenticated: signal(true),
    profile: signal({
      id: 1,
      email: 'student@study2work.edu.vn',
      full_name: 'Nguyễn Minh An',
      role: 'STUDENT',
      status: 'ACTIVE',
    }),
    endLocalSession: vi.fn(),
  };
}

describe('StudentLayout', () => {
  async function setup() {
    const session = createMockSession();
    await TestBed.configureTestingModule({
      imports: [StudentLayout],
      providers: [
        provideRouter([
          {
            path: 'student',
            component: StudentLayout,
            children: [
              { path: '', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'courses', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'courses/:id', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'progress', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'discussions', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'profile', component: DummyStudentScreen, data: { shell: 'portal' } },
              { path: 'notifications', component: DummyStudentScreen, data: { shell: 'portal' } },
              {
                path: 'quizzes/:quizId/attempts/:attemptId',
                component: DummyStudentScreen,
                data: { shell: 'exam' },
              },
            ],
          },
        ]),
        { provide: StudentSessionService, useValue: session },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    return { harness, session };
  }

  it('renders unified Student header without public Trang chủ/Khóa học links or fake search bar', async () => {
    const { harness } = await setup();
    await harness.navigateByUrl('/student');

    const root = harness.fixture.nativeElement as HTMLElement;
    const brandLink = root.querySelector<HTMLAnchorElement>('study-brand-logo a');
    expect(brandLink?.getAttribute('href')).toBe('/');
    expect(root.querySelector('.portal-search')).toBeNull();

    const navLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('.portal-navigation a')).map(
      (link) => link.textContent?.trim(),
    );
    expect(navLinks).toEqual(['Tổng quan', 'Khóa học của tôi', 'Tiến độ', 'Thảo luận']);
    expect(navLinks).not.toContain('Trang chủ');
    expect(navLinks).not.toContain('Khóa học');
    expect(navLinks).not.toContain('Lộ trình học');
    expect(navLinks).not.toContain('Diễn đàn');

    const activeOverview = root.querySelector<HTMLAnchorElement>('.portal-navigation a[href="/student"]');
    expect(activeOverview?.getAttribute('aria-current')).toBe('page');
    expect(activeOverview?.classList.contains('is-active')).toBe(true);
    expect(root.querySelector('.portal-profile-link')?.textContent).toContain('Nguyễn Minh An');
  });

  it('highlights the active section across child routes, progress, discussions, profile, and notifications', async () => {
    const { harness } = await setup();

    await harness.navigateByUrl('/student/courses/7');
    let root = harness.fixture.nativeElement as HTMLElement;
    expect(
      root.querySelector<HTMLAnchorElement>('.portal-navigation a[href="/student/courses"]')?.getAttribute('aria-current'),
    ).toBe('page');

    await harness.navigateByUrl('/student/progress');
    root = harness.fixture.nativeElement as HTMLElement;
    expect(
      root.querySelector<HTMLAnchorElement>('.portal-navigation a[href="/student/progress"]')?.getAttribute('aria-current'),
    ).toBe('page');

    await harness.navigateByUrl('/student/discussions');
    root = harness.fixture.nativeElement as HTMLElement;
    expect(
      root.querySelector<HTMLAnchorElement>('.portal-navigation a[href="/student/discussions"]')?.getAttribute('aria-current'),
    ).toBe('page');

    await harness.navigateByUrl('/student/profile');
    root = harness.fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLAnchorElement>('.portal-profile-link')?.getAttribute('aria-current')).toBe('page');

    await harness.navigateByUrl('/student/notifications');
    root = harness.fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLAnchorElement>('.portal-notice')?.getAttribute('aria-current')).toBe('page');
  });

  it('hides the Student header in focused exam mode', async () => {
    const { harness } = await setup();
    await harness.navigateByUrl('/student/quizzes/1/attempts/2');

    const root = harness.fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.portal-header')).toBeNull();
    expect(root.querySelector('.exam-shell')).not.toBeNull();
  });
});
