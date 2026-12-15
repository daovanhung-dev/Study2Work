import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterOutlet } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from './admin-session.service';
import { MentorSessionService } from './mentor-session.service';
import {
  redirectAuthenticatedGuestCourses,
  redirectAuthenticatedGuestResource,
  redirectAuthenticatedSharedRoute,
} from './public-session-redirect.guard';
import { StudentSessionService } from './student-session.service';

@Component({
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class RoutePage {}

describe('public session redirect guards', () => {
  let authenticated: { student: boolean; mentor: boolean; admin: boolean };

  beforeEach(async () => {
    authenticated = { student: false, mentor: false, admin: false };

    await TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: '',
            pathMatch: 'full',
            component: RoutePage,
            canActivate: [redirectAuthenticatedSharedRoute],
          },
          { path: 'login', component: RoutePage, canActivate: [redirectAuthenticatedSharedRoute] },
          { path: 'register', component: RoutePage, canActivate: [redirectAuthenticatedSharedRoute] },
          {
            path: 'register/verification',
            component: RoutePage,
            canActivate: [redirectAuthenticatedSharedRoute],
          },
          { path: 'forbidden', component: RoutePage },
          { path: 'not-found', component: RoutePage },
          { path: 'operations/:operationId', component: RoutePage },
          {
            path: 'courses',
            canActivate: [redirectAuthenticatedGuestCourses],
            children: [
              { path: 'search', component: RoutePage },
              { path: ':courseId', component: RoutePage },
              { path: '', pathMatch: 'full', component: RoutePage },
            ],
          },
          {
            path: 'resources/:resourceId',
            component: RoutePage,
            canActivate: [redirectAuthenticatedGuestResource],
          },
          {
            path: 'student',
            component: RoutePage,
            children: [
              { path: '', pathMatch: 'full', component: RoutePage },
              {
                path: 'discovery',
                children: [
                  { path: '', pathMatch: 'full', component: RoutePage },
                  { path: 'search', component: RoutePage },
                  { path: ':courseId', component: RoutePage },
                ],
              },
            ],
          },
          { path: 'mentor', component: RoutePage },
          { path: 'admin', component: RoutePage },
        ]),
        {
          provide: StudentSessionService,
          useValue: { isAuthenticated: () => authenticated.student },
        },
        {
          provide: MentorSessionService,
          useValue: { isAuthenticated: () => authenticated.mentor },
        },
        {
          provide: AdminSessionService,
          useValue: { isAuthenticated: () => authenticated.admin },
        },
      ],
    }).compileComponents();
  });

  it('keeps Shared and Guest pages public when no role session is confirmed', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/login', RoutePage);
    expect(TestBed.inject(Location).path()).toBe('/login');

    await harness.navigateByUrl('/courses/search?q=react#results', RoutePage);
    expect(TestBed.inject(Router).url).toBe('/courses/search?q=react#results');
  });

  it.each([
    ['/', '/student'],
    ['/login', '/mentor'],
    ['/register', '/admin'],
    ['/register/verification', '/student'],
  ])('sends authenticated Shared route %s to its role home', async (source, destination) => {
    authenticated.student = destination === '/student';
    authenticated.mentor = destination === '/mentor';
    authenticated.admin = destination === '/admin';
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl(source, RoutePage);

    expect(TestBed.inject(Location).path()).toBe(destination);
  });

  it('redirects a Student catalog visit to the Student discovery home', async () => {
    authenticated.student = true;
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/courses', RoutePage);

    expect(TestBed.inject(Location).path()).toBe('/student/discovery');
  });

  it('preserves search query and fragment when redirecting to Student discovery search', async () => {
    authenticated.student = true;
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl(
      '/courses/search?q=react&category=backend&page=2#results',
      RoutePage,
    );

    const destination = TestBed.inject(Router).parseUrl(TestBed.inject(Router).url);
    expect(destination.root.children['primary']?.segments.map((segment) => segment.path)).toEqual([
      'student',
      'discovery',
      'search',
    ]);
    expect(destination.queryParams).toEqual({ q: 'react', category: 'backend', page: '2' });
    expect(destination.fragment).toBe('results');
  });

  it('preserves course detail context when redirecting to the Student alias', async () => {
    authenticated.student = true;
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/courses/course-42?tab=resources#course-content', RoutePage);

    const destination = TestBed.inject(Router).parseUrl(TestBed.inject(Router).url);
    expect(destination.root.children['primary']?.segments.map((segment) => segment.path)).toEqual([
      'student',
      'discovery',
      'course-42',
    ]);
    expect(destination.queryParams).toEqual({ tab: 'resources' });
    expect(destination.fragment).toBe('course-content');
  });

  it('uses the active role priority when more than one role session exists', async () => {
    authenticated = { student: true, mentor: true, admin: true };
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/courses/search?q=react', RoutePage);

    expect(TestBed.inject(Location).path()).toBe('/student/discovery/search?q=react');
  });

  it.each([
    ['student', '/student'],
    ['mentor', '/mentor'],
    ['admin', '/admin'],
  ] as const)('redirects a %s resource visit to the role home', async (role, destination) => {
    authenticated[role] = true;
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/resources/resource-17', RoutePage);

    expect(TestBed.inject(Location).path()).toBe(destination);
  });

  it.each(['/forbidden', '/not-found', '/operations/operation-42'])(
    'keeps Shared exception route %s available to an authenticated user',
    async (path) => {
      authenticated.admin = true;
      const harness = await RouterTestingHarness.create();

      await harness.navigateByUrl(path, RoutePage);

      expect(TestBed.inject(Location).path()).toBe(path);
    },
  );
});
