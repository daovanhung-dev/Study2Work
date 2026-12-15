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
    }
  });
});
