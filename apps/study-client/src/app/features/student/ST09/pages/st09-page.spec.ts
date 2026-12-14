import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import type { StudentCourseProgress } from '../../shared/models/student-api.models';
import { ST09CourseOverviewService } from '../data-access/st09-course-overview.service';
import { ST09Page } from './st09-page';

describe('ST09Page', () => {
  it('hides retry when the course ID is invalid and makes no API request', async () => {
    const data = {
      activeCourses: vi.fn(() =>
        of(
          envelope({
            items: [],
            pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
          }),
        ),
      ),
      progress: vi.fn(() =>
        of(
          envelope<StudentCourseProgress>({
            course_id: '42',
            completed_lessons: 0,
            total_lessons: 0,
            completed_quizzes: 0,
            total_quizzes: 0,
            completed_assignments: 0,
            total_assignments: 0,
            progress_percent: 0,
            has_content: false,
          }),
        ),
      ),
    };
    await TestBed.configureTestingModule({
      imports: [ST09Page],
      providers: [
        provideRouter([{ path: 'student/courses/:courseId', component: ST09Page }]),
        { provide: ST09CourseOverviewService, useValue: data },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/courses/not-valid', ST09Page);

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.course-overview__error')?.textContent).toContain(
      'Không tìm thấy khóa học này.',
    );
    expect(root.querySelector('.course-overview__error button')).toBeNull();
    expect(data.activeCourses).not.toHaveBeenCalled();
    expect(data.progress).not.toHaveBeenCalled();
  });

  it('loads progress and curriculum only after confirming active enrollment', async () => {
    const data = {
      curriculum: vi.fn(() =>
        of(
          envelope({
            items: [
              {
                id: 7,
                course_id: 42,
                title: 'Bài học đầu tiên',
                order: 1,
                status: 'PUBLISHED',
              },
            ],
            pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
          }),
        ),
      ),
      activeCourses: vi.fn(() =>
        of(
          envelope({
            items: [
              {
                course_id: 42,
                name: 'Lập trình Web',
                enrollment_status: 'ACTIVE',
                enrolled_at: '2026-11-20T09:00:00Z',
              },
            ],
            pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
          }),
        ),
      ),
      progress: vi.fn(() =>
        of(
          envelope<StudentCourseProgress>({
            course_id: '42',
            completed_lessons: 1,
            total_lessons: 4,
            completed_quizzes: 0,
            total_quizzes: 0,
            completed_assignments: 0,
            total_assignments: 0,
            progress_percent: 25,
            has_content: true,
          }),
        ),
      ),
    };
    await TestBed.configureTestingModule({
      imports: [ST09Page],
      providers: [
        provideRouter([{ path: 'student/courses/:courseId', component: ST09Page }]),
        { provide: ST09CourseOverviewService, useValue: data },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/courses/42', ST09Page);
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.textContent).toContain('Lập trình Web');
    expect(root.textContent).toContain('25%');
    expect(root.textContent).toContain('Bài học đầu tiên');
    expect(root.querySelectorAll('[data-lesson-id]')).toHaveLength(1);
    expect(root.querySelector('a[href="/student/lessons/7/start"]')).not.toBeNull();
    expect(data.curriculum).toHaveBeenCalledExactlyOnceWith('42');
    expect(root.textContent).not.toContain('API #');
    expect(data.activeCourses).toHaveBeenCalledWith(1);
    expect(data.progress).toHaveBeenCalledWith('42');
  });
});

function envelope<T>(data: T) {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Retrieved.',
    data,
    traceId: 'test-trace',
  };
}
