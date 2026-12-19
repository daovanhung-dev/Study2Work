import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it } from 'vitest';

import { StudentSessionService } from '../../core/auth/student-session.service';
import { StudentLayout } from './student-layout';

@Component({ standalone: true, selector: 'study-discovery-route-stub', template: '<p>Discovery</p>' })
class DiscoveryRouteStub {}

describe('StudentLayout discovery workspace', () => {
  it('keeps the workspace shell and active discovery control on catalog, search and detail routes', async () => {
    const session = {
      isAuthenticated: () => true,
      profile: () => ({ full_name: 'Test Student', email: 'student@example.test', role: 'STUDENT' }),
      persistenceWarning: () => false,
      restoreError: () => false,
    };

    await TestBed.configureTestingModule({
      imports: [StudentLayout, DiscoveryRouteStub],
      providers: [
        provideRouter([
          {
            path: 'student',
            component: StudentLayout,
            children: [
              {
                path: 'discovery',
                data: { shell: 'custom', studentWorkspace: true, discoveryContext: 'student' },
                children: [
                  { path: 'search', component: DiscoveryRouteStub },
                  { path: ':courseId', component: DiscoveryRouteStub },
                  { path: '', pathMatch: 'full', component: DiscoveryRouteStub },
                ],
              },
            ],
          },
        ]),
        { provide: StudentSessionService, useValue: session },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    const layout = await harness.navigateByUrl('/student/discovery', StudentLayout);
    const router = TestBed.inject(Router);
    const shell = harness.fixture.nativeElement as HTMLElement;

    for (const url of [
      '/student/discovery',
      '/student/discovery/search?q=react&page=2',
      '/student/discovery/42?tab=curriculum',
    ]) {
      await router.navigateByUrl(url);
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();

      expect(layout.isLearningWorkspace).toBe(true);
      expect(layout.workspaceSection).toBe('discovery');
      expect(shell.querySelector('.workspace-header')).not.toBeNull();
      expect(shell.querySelector('a[aria-current="page"]')?.getAttribute('href')).toBe(
        '/student/discovery',
      );
      const toggle = shell.querySelector<HTMLButtonElement>('.workspace-nav-toggle');
      const nav = shell.querySelector<HTMLElement>('#student-workspace-nav');
      expect(toggle?.getAttribute('aria-expanded')).toBe('false');
      expect(nav?.classList.contains('workspace-nav--mobile-collapsed')).toBe(true);
      toggle?.click();
      harness.fixture.detectChanges();
      expect(toggle?.getAttribute('aria-expanded')).toBe('true');
      expect(nav?.classList.contains('workspace-nav--mobile-collapsed')).toBe(false);
      toggle?.click();
      harness.fixture.detectChanges();
    }
  });
});

@Component({ standalone: true, selector: 'study-progress-route-stub', template: '<p>Progress</p>' })
class ProgressRouteStub {}

describe('StudentLayout progress workspace chrome', () => {
  it('keeps related destinations in the workspace and marks the matching navigation item', async () => {
    const session = {
      isAuthenticated: () => true,
      profile: () => ({ full_name: 'Test Student', email: 'student@example.test', role: 'STUDENT' }),
      persistenceWarning: () => false,
      restoreError: () => false,
    };

    await TestBed.configureTestingModule({
      imports: [StudentLayout, ProgressRouteStub],
      providers: [
        provideRouter([
          {
            path: 'student',
            component: StudentLayout,
            children: [
              { path: 'progress', component: ProgressRouteStub, data: workspacePortalData },
              {
                path: 'progress/:courseId',
                component: ProgressRouteStub,
                data: workspacePortalData,
              },
              { path: 'achievements', component: ProgressRouteStub, data: workspacePortalData },
              { path: 'notifications', component: ProgressRouteStub, data: workspacePortalData },
            ],
          },
        ]),
        { provide: StudentSessionService, useValue: session },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    const layout = await harness.navigateByUrl('/student/progress', StudentLayout);
    const router = TestBed.inject(Router);
    const shell = harness.fixture.nativeElement as HTMLElement;

    for (const url of [
      '/student/progress',
      '/student/progress/12',
      '/student/achievements',
    ]) {
      await router.navigateByUrl(url);
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();

      expect(layout.isLearningWorkspace).toBe(true);
      expect(layout.isWorkspaceChromeOnly).toBe(true);
      expect(layout.isWorkspaceDesign).toBe(false);
      expect(layout.shellMode).toBe('portal');
      expect(layout.workspaceSection).toBe('progress');
      expect(shell.querySelector('.workspace-header')).not.toBeNull();
      expect(shell.querySelector('.student-shell.workspace-chrome-only')).not.toBeNull();
      expect(shell.querySelector('#student-learning-workspace')).toBeNull();
      expect(shell.querySelector('.student-main.portal-main')).not.toBeNull();
      expect(shell.querySelector('.workspace-nav a[aria-current="page"]')?.getAttribute('href'))
        .toBe('/student/progress');
    }

    await router.navigateByUrl('/student/notifications');
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(layout.workspaceSection).toBeNull();
    expect(shell.querySelector('.workspace-nav a[aria-current="page"]')).toBeNull();
    expect(shell.querySelector('.workspace-notifications.is-active')?.getAttribute('aria-current'))
      .toBe('page');
    expect(shell.querySelector('.student-main.portal-main')).not.toBeNull();
  });
});

const workspacePortalData = { shell: 'portal', studentWorkspaceChrome: true };
