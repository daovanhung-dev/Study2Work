import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { StudentSessionService } from '../../../../core/auth/student-session.service';
import { ST10Page } from '../../ST10/pages/st10-page';
import { ST11Page } from '../../ST11/pages/st11-page';
import { ST12Page } from '../../ST12/pages/st12-page';
import { ST09Page } from './st09-page';

describe('Student course-to-lesson HTTP flow', () => {
  let http: HttpTestingController;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          { path: 'student/courses/:courseId', component: ST09Page },
          { path: 'student/lessons/:lessonId/start', component: ST10Page },
          { path: 'student/lessons/:lessonId/resources', component: ST12Page },
          { path: 'student/lessons/:lessonId', component: ST11Page },
        ]),
        {
          provide: StudentSessionService,
          useValue: {
            getStudentAccessToken: () => of('student-test-token'),
            isAuthenticated: () => true,
            profile: () => ({ full_name: 'Sinh viên kiểm thử' }),
            endLocalSession: vi.fn(),
          },
        },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    try {
      http.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  async function openCourse() {
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/student/courses/42', ST09Page);
    const courses = http.expectOne('/api/v1/users/me/courses?status=ACTIVE&page=1');
    expect(courses.request.headers.get('Authorization')).toBe('Bearer student-test-token');
    courses.flush(
      envelope({
        items: [
          {
            course_id: 42,
            name: 'Khóa học mẫu',
            enrollment_status: 'ACTIVE',
            enrolled_at: '2026-12-12T01:00:00Z',
          },
        ],
        pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
      }),
    );
    return { harness, page };
  }

  it('opens a lesson through access/start, saves completion, and opens resources', async () => {
    const { harness } = await openCourse();
    const curriculum = http.expectOne('/api/v1/courses/42/curriculum');
    expect(curriculum.request.headers.has('Authorization')).toBe(false);
    curriculum.flush(
      envelope({ items: [lesson], pagination: { page: 1, size: 1, total: 1, total_pages: 1 } }),
    );
    http.expectOne('/api/v1/users/me/progress/42').flush(
      envelope({
        course_id: '42',
        completed_lessons: 0,
        total_lessons: 1,
        completed_quizzes: 0,
        total_quizzes: 0,
        completed_assignments: 0,
        total_assignments: 0,
        progress_percent: 0,
        has_content: true,
      }),
    );
    harness.fixture.detectChanges();
    expect(
      harness.routeNativeElement?.querySelector('a[href="/student/lessons/7/start"]'),
    ).not.toBeNull();

    const gate = await harness.navigateByUrl('/student/lessons/7/start', ST10Page);
    http.expectOne('/api/v1/lessons/7/access').flush(envelope(lesson));
    gate.startLesson();
    const start = http.expectOne('/api/v1/lessons/7/start');
    expect(start.request.method).toBe('POST');
    start.flush(envelope(lesson, 'DESIGN_RESOURCE_CREATED'));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();
    http.expectOne('/api/v1/lessons/7').flush(envelope(lesson));
    http
      .expectOne('/api/v1/users/me/progress/42')
      .flush(
        envelope({
          course_id: '42',
          completed_lessons: 0,
          total_lessons: 0,
          completed_quizzes: 0,
          total_quizzes: 0,
          completed_assignments: 0,
          total_assignments: 0,
          progress_percent: 0,
          has_content: false,
          lessons: [],
        }),
      );
    harness.fixture.detectChanges();
    expect(harness.routeNativeElement?.querySelector('video')?.getAttribute('src')).toBe(
      lesson.video_url,
    );

    harness.routeNativeElement?.querySelector<HTMLButtonElement>('button')?.click();
    const save = http.expectOne('/api/v1/lessons/7/progress');
    expect(save.request.method).toBe('PATCH');
    expect(save.request.body).toEqual({ percent: 100, completed: true });
    save.flush(envelope(lesson, 'DESIGN_RESOURCE_UPDATED'));
    http
      .expectOne('/api/v1/users/me/progress/42')
      .flush(
        envelope({
          course_id: '42',
          completed_lessons: 0,
          total_lessons: 0,
          completed_quizzes: 0,
          total_quizzes: 0,
          completed_assignments: 0,
          total_assignments: 0,
          progress_percent: 0,
          has_content: false,
          lessons: [],
        }),
      );
    http.expectOne('/api/v1/lessons/7/next').flush(envelope({ ...lesson, id: 8, order: 2 }));
    harness.fixture.detectChanges();
    expect(
      harness.routeNativeElement?.querySelector('a[href="/student/lessons/8/start"]'),
    ).not.toBeNull();

    await harness.navigateByUrl('/student/lessons/7/resources', ST12Page);
    http.expectOne('/api/v1/lessons/7/resources').flush(
      envelope({
        ...lesson,
        resources: [{ id: 3, lesson_id: 7, name: 'Tài liệu bài học', type: 'PDF', url: null }],
      }),
    );
    harness.fixture.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Tài liệu bài học');
    expect(harness.routeNativeElement?.querySelector('a[href^="/resources/3"]')).not.toBeNull();
  });

  it('keeps lesson selection usable when progress fails and rejects cross-course rows', async () => {
    const { harness, page } = await openCourse();
    http.expectOne('/api/v1/users/me/progress/42').flush({}, { status: 500, statusText: 'Failed' });
    http
      .expectOne('/api/v1/courses/42/curriculum')
      .flush(
        envelope({ items: [lesson], pagination: { page: 1, size: 1, total: 1, total_pages: 1 } }),
      );
    harness.fixture.detectChanges();
    expect(page.error()).toBeTruthy();
    expect(
      harness.routeNativeElement?.querySelector('a[href="/student/lessons/7/start"]'),
    ).not.toBeNull();

    page.retry();
    http.expectOne('/api/v1/users/me/courses?status=ACTIVE&page=1').flush(
      envelope({
        items: [
          {
            course_id: 42,
            name: 'Khóa học mẫu',
            enrollment_status: 'ACTIVE',
            enrolled_at: '2026-12-12T01:00:00Z',
          },
        ],
        pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
      }),
    );
    http.expectOne('/api/v1/users/me/progress/42').flush({}, { status: 500, statusText: 'Failed' });
    http.expectOne('/api/v1/courses/42/curriculum').flush(
      envelope({
        items: [{ ...lesson, course_id: 99 }],
        pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
      }),
    );
    expect(page.lessons()).toEqual([]);
    expect(page.curriculumError()).toBeTruthy();
  });
});

const lesson = {
  id: 7,
  course_id: 42,
  title: 'Bài học mẫu',
  order: 1,
  status: 'PUBLISHED',
  content: 'Nội dung bài học',
  video_url: 'https://example.com/lesson.mp4',
};

function envelope<T>(data: T, businessCode = 'DESIGN_RESOURCE_RETRIEVED') {
  return { success: true, businessCode, message: 'OK', data };
}
