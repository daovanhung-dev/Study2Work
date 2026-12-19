import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Subject, of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import { ST08CoursesService } from '../data-access/st08-courses.service';
import { ST08Page } from './st08-page';

describe('ST08Page', () => {
  it('filters completed courses and ignores late progress from the prior filter', async () => {
    const pending = new Subject<unknown>();
    const data = {
      courses: vi
        .fn()
        .mockReturnValueOnce(of(envelope(page([activeCourse], 1))))
        .mockReturnValueOnce(of(envelope(page([completedCourse], 1)))),
      courseProgress: vi.fn(() => pending),
    };
    await TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [provideRouter([]), { provide: ST08CoursesService, useValue: data }],
    }).compileComponents();
    const fixture = TestBed.createComponent(ST08Page);
    fixture.detectChanges();
    fixture.componentInstance.changeFilter('completed');
    pending.next(envelope(progress('42')));
    fixture.detectChanges();
    expect(data.courses).toHaveBeenLastCalledWith(1, 'COMPLETED');
    expect(data.courseProgress).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.courseProgress()).toEqual({});
    expect(fixture.nativeElement.textContent).toContain('Thiết kế giao diện');
    expect(fixture.nativeElement.textContent).not.toContain('Lập trình Web');
    expect(fixture.nativeElement.querySelector('a[href="/student/courses/12"]')?.textContent)
      .toContain('Xem lại khóa học');
    expect(fixture.nativeElement.textContent).not.toContain('Chưa thể tiếp tục khóa học này');
  });

  it('keeps courses visible on progress failure and retries just the progress request', async () => {
    const data = {
      courses: vi.fn(() => of(envelope(page([activeCourse], 1)))),
      courseProgress: vi
        .fn()
        .mockReturnValueOnce(throwError(() => new Error('offline')))
        .mockReturnValueOnce(of(envelope(progress('42')))),
    };
    await TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [provideRouter([]), { provide: ST08CoursesService, useValue: data }],
    }).compileComponents();
    const fixture = TestBed.createComponent(ST08Page);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Lập trình Web');
    expect(fixture.componentInstance.progressErrors()['42']).toBeTruthy();
    fixture.componentInstance.retryProgress(42);
    fixture.detectChanges();
    expect(data.courses).toHaveBeenCalledTimes(1);
    expect(data.courseProgress).toHaveBeenCalledTimes(2);
    expect(fixture.nativeElement.querySelector('progress')?.value).toBe(25);
  });
  it('marks the current courses navigation link for assistive technology', async () => {
    const data = {
      courses: vi.fn(() => of(envelope(page([activeCourse], 1)))),
      courseProgress: vi.fn((courseId: string) => of(envelope(progress(courseId)))),
    };
    await TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [
        provideRouter([{ path: 'student/courses', component: ST08Page }]),
        { provide: ST08CoursesService, useValue: data },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/courses', ST08Page);

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('[data-screen-id="ST-08"]')).not.toBeNull();
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Khóa học của tôi');
    expect(root.querySelector('.my-courses__filters button.active')?.getAttribute('aria-pressed')).toBe('true');
  });

  it('routes both course discovery actions into the Student discovery flow', async () => {
    const data = {
      courses: vi.fn(() => of(envelope(page([], 0)))),
      courseProgress: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [
        provideRouter([{ path: 'student/courses', component: ST08Page }]),
        { provide: ST08CoursesService, useValue: data },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/courses', ST08Page);
    const root = harness.routeNativeElement as HTMLElement;
    const discoveryLinks = [...root.querySelectorAll<HTMLAnchorElement>('a')]
      .filter((link) => link.textContent?.includes('Khám phá khóa học'));

    expect(discoveryLinks).toHaveLength(2);
    expect(discoveryLinks.map((link) => link.getAttribute('href')))
      .toEqual(['/student/discovery', '/student/discovery']);
  });

  it('filters to active enrollments and makes the matching request', async () => {
    const data = {
      courseProgress: vi.fn((courseId: string) => of(envelope(progress(courseId)))),
      courses: vi
        .fn()
        .mockReturnValueOnce(of(envelope(page([activeCourse, completedCourse], 2))))
        .mockReturnValueOnce(of(envelope(page([activeCourse], 1)))),
    };
    await TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [provideRouter([]), { provide: ST08CoursesService, useValue: data }],
    }).compileComponents();

    const fixture = TestBed.createComponent(ST08Page);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Lập trình Web');
    expect(root.textContent).toContain('Thiết kế giao diện');
    expect(data.courseProgress).toHaveBeenCalledExactlyOnceWith('42');
    expect(root.querySelector('progress')?.value).toBe(25);
    expect(data.courses).toHaveBeenNthCalledWith(1, 1, undefined);

    const activeFilter = Array.from(root.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Đang học'),
    );
    activeFilter!.click();
    fixture.detectChanges();

    expect(data.courses).toHaveBeenNthCalledWith(2, 1, 'ACTIVE');
    expect(root.textContent).toContain('Lập trình Web');
    expect(root.textContent).not.toContain('Thiết kế giao diện');
  });
  it('returns from a removed last page to the last valid page', () => {
    const first = {
      items: Array.from({ length: 20 }, (_, index) => ({ ...activeCourse, course_id: 42 + index })),
      pagination: { page: 1, size: 20, total: 21, total_pages: 2 },
    };
    const shrunk = { items: [], pagination: { page: 2, size: 20, total: 1, total_pages: 1 } };
    const data = {
      courses: vi
        .fn()
        .mockReturnValueOnce(of(envelope(first)))
        .mockReturnValueOnce(of(envelope(shrunk)))
        .mockReturnValueOnce(of(envelope(page([activeCourse], 1)))),
      courseProgress: vi.fn(() => of(envelope(progress('42')))),
    };
    TestBed.configureTestingModule({
      imports: [ST08Page],
      providers: [provideRouter([]), { provide: ST08CoursesService, useValue: data }],
    });
    const fixture = TestBed.createComponent(ST08Page);
    fixture.detectChanges();
    fixture.componentInstance.changePage(1);
    fixture.detectChanges();
    expect(data.courses.mock.calls.map((args) => args[0])).toEqual([1, 2, 1]);
    expect(fixture.componentInstance.page()).toBe(1);
    expect(fixture.componentInstance.courses()).toHaveLength(1);
  });
});

const activeCourse = {
  course_id: 42,
  name: 'Lập trình Web',
  enrollment_status: 'ACTIVE',
  enrolled_at: '2026-11-20T09:00:00Z',
  course_status: 'PUBLISHED',
};

const completedCourse = {
  course_id: 12,
  name: 'Thiết kế giao diện',
  enrollment_status: 'COMPLETED',
  enrolled_at: '2026-11-19T09:00:00Z',
  course_status: 'PUBLISHED',
};

function page<T>(items: T[], total: number) {
  return {
    items,
    pagination: {
      page: 1,
      size: 20,
      total,
      total_pages: total === 0 ? 0 : Math.ceil(total / 20),
    },
  };
}

function progress(courseId: string) {
  return {
    course_id: courseId,
    completed_lessons: 1,
    total_lessons: 4,
    completed_quizzes: 0,
    total_quizzes: 0,
    completed_assignments: 0,
    total_assignments: 0,
    progress_percent: 25,
    has_content: true,
  };
}

function envelope<T>(data: T) {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Retrieved.',
    data,
    traceId: 'test-trace',
  };
}
