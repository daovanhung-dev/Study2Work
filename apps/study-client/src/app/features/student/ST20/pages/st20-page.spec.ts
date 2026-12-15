import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ST20ProgressService } from '../data-access/st20-progress.service';
import type {
  StudentAchievement,
  StudentCourseProgress,
  StudentCourseSummary,
  StudentPage,
} from '../../shared/models/student-api.models';
import { ST20Page } from './st20-page';

describe('ST20Page', () => {
  let aggregateProgress: ReturnType<typeof vi.fn>;
  let activeCourses: ReturnType<typeof vi.fn>;
  let achievements: ReturnType<typeof vi.fn>;
  let progress: StudentCourseProgress;
  let award: StudentAchievement;

  beforeEach(async () => {
    progress = courseProgress('12');
    award = {
      id: 81,
      code: 'COURSE_COMPLETION',
      title: 'Course completed',
      awarded_at: '2026-11-27T09:00:00Z',
      course_id: 12,
    };
    aggregateProgress = vi.fn(() => of(apiEnvelope({ courses: [progress] })));
    activeCourses = vi.fn((page: number) =>
      of(apiEnvelope(coursePage([courseSummary(12)], 1, page))),
    );
    achievements = vi.fn(() => of(apiEnvelope(achievementPage([award]))));

    await TestBed.configureTestingModule({
      imports: [ST20Page],
      providers: [
        provideRouter([{ path: 'student/progress', component: ST20Page }]),
        {
          provide: ST20ProgressService,
          useValue: { aggregateProgress, activeCourses, achievements },
        },
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('joins API #21 progress to API #20 course names and retains source fields', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(aggregateProgress).toHaveBeenCalledTimes(1);
    expect(activeCourses).toHaveBeenCalledWith(1);
    expect(achievements).toHaveBeenCalledTimes(1);
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Course 12');
    expect(root.querySelector('.progress-course-card__percent')?.textContent).toContain('50%');
    expect(root.querySelector('.progress-course-card progress')?.getAttribute('value')).toBe('50');
    expect(root.querySelector('.progress-course-card__counts')?.textContent).toContain('1 / 2');
    expect(root.querySelector('.progress-course-card a')?.getAttribute('href')).toBe(
      '/student/progress/12',
    );
    expect(root.querySelector('.progress-api-gate')).toBeNull();
    expect(root.querySelector('.api-list strong')?.textContent).toContain('Course completed');
  });

  it('requests every API #20 page before joining a later course name', async () => {
    progress = courseProgress('21');
    aggregateProgress.mockReturnValue(of(apiEnvelope({ courses: [progress] })));
    activeCourses.mockImplementation((page: number) =>
      of(
        apiEnvelope(
          coursePage(
            page === 1
              ? Array.from({ length: 20 }, (_, index) => courseSummary(index + 1))
              : [courseSummary(21)],
            21,
            page,
          ),
        ),
      ),
    );

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(activeCourses).toHaveBeenNthCalledWith(1, 1);
    expect(activeCourses).toHaveBeenNthCalledWith(2, 2);
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Course 21');
    expect(
      Array.from(root.querySelectorAll('[role="status"]')).some((node) =>
        node.textContent?.includes('đồng bộ được'),
      ),
    ).toBe(false);
  });

  it('keeps API #21 rows by course ID when API #20 cannot supply a name', async () => {
    activeCourses.mockImplementationOnce(() => throwError(() => ({ status: 0 })));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Khóa học 12');
    expect(root.querySelector('.progress-course-card__id')?.textContent).toContain('12');
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'Một số tên khóa học chưa đồng bộ được',
    );
    expect(root.querySelector('.progress-course-card__percent')?.textContent).toContain('50%');
  });

  it('keeps valid progress and reports malformed records returned by API #21', async () => {
    aggregateProgress.mockReturnValue(
      of(apiEnvelope({ courses: [progress, { ...progress, progress_percent: 99 }] })),
    );

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelectorAll('.progress-course-card')).toHaveLength(1);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      '1 bản ghi tiến độ chưa đồng bộ được',
    );
  });

  it('keeps achievement data visible when the progress request fails and allows progress retry', async () => {
    aggregateProgress
      .mockImplementationOnce(() => throwError(() => ({ status: 0 })))
      .mockReturnValue(of(apiEnvelope({ courses: [progress] })));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.progress-course-card')).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent).not.toBe('');
    expect(root.querySelector('.api-list strong')?.textContent).toContain('Course completed');

    const retry = Array.from(root.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Tải lại tiến độ'),
    );
    retry?.click();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(aggregateProgress).toHaveBeenCalledTimes(2);
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Course 12');
  });

  it('keeps progress visible when the achievement request fails and allows award retry', async () => {
    achievements
      .mockImplementationOnce(() => throwError(() => ({ status: 0 })))
      .mockReturnValue(of(apiEnvelope(achievementPage([award]))));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Course 12');
    expect(root.querySelector('.api-list')).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent).not.toBe('');

    const retry = Array.from(root.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Tải lại thành tích'),
    );
    retry?.click();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(achievements).toHaveBeenCalledTimes(2);
    expect(root.querySelector('.progress-course-card h3')?.textContent).toContain('Course 12');
    expect(root.querySelector('.api-list strong')?.textContent).toContain('Course completed');
  });

  it('retains returned awards and offers retry when their count and page disagree', async () => {
    achievements.mockReturnValueOnce(of(apiEnvelope(achievementPage([award], 2))));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/progress', ST20Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.api-list strong')?.textContent).toContain('Course completed');
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'Số lượng tổng và bản ghi thành tích chưa khớp',
    );
    const retry = Array.from(root.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Tải lại thành tích'),
    );
    retry?.click();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(achievements).toHaveBeenCalledTimes(2);
    expect(
      Array.from(root.querySelectorAll('[role="status"]')).some((node) =>
        node.textContent?.includes('Số lượng tổng và bản ghi thành tích chưa khớp'),
      ),
    ).toBe(false);
    expect(root.querySelector('.api-list strong')?.textContent).toContain('Course completed');
  });
});

function courseProgress(courseId: string): StudentCourseProgress {
  return {
    course_id: courseId,
    completed_lessons: 1,
    total_lessons: 2,
    completed_quizzes: 1,
    total_quizzes: 1,
    completed_assignments: 0,
    total_assignments: 1,
    progress_percent: 50,
    has_content: true,
  };
}

function courseSummary(courseId: number): StudentCourseSummary {
  return {
    course_id: courseId,
    name: `Course ${courseId}`,
    enrollment_status: 'ACTIVE',
    enrolled_at: new Date(Date.UTC(2026, 10, 27) - courseId * 86_400_000).toISOString(),
  };
}

function coursePage(
  items: StudentCourseSummary[],
  total: number,
  page: number,
): StudentPage<StudentCourseSummary> {
  return {
    items,
    pagination: {
      page,
      size: 20,
      total,
      total_pages: Math.ceil(total / 20),
    },
  };
}

function achievementPage(
  items: StudentAchievement[],
  total = items.length,
): StudentPage<StudentAchievement> {
  return {
    items,
    pagination: {
      page: 1,
      size: Math.max(items.length, 1),
      total,
      total_pages: total > 0 ? 1 : 0,
    },
  };
}

function apiEnvelope<T>(data: T) {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Resources loaded.',
    data,
    meta: {},
    traceId: 'st20-test',
  };
}
