import type { Provider, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { NEVER, of, throwError } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ME05LectureDetailService } from './ME05/data-access/me05-lecture-detail.service';
import { ME05Page } from './ME05/pages/me05-page';
import { ME06ContentTreeService } from './ME06/data-access/me06-content-tree.service';
import { ME06Page } from './ME06/pages/me06-page';
import { ME09SubmissionsService } from './ME09/data-access/me09-submissions.service';
import { ME09Page } from './ME09/pages/me09-page';
import { ME10SubmissionReviewService } from './ME10/data-access/me10-submission-review.service';
import { ME10Page } from './ME10/pages/me10-page';
import { ME11SupportInboxService } from './ME11/data-access/me11-support-inbox.service';
import { ME11DiscussionsService } from './ME11/data-access/me11-discussions.service';
import { ME11Page } from './ME11/pages/me11-page';
import { ME13RecipientsService } from './ME13/data-access/me13-recipients.service';
import { ME13Page } from './ME13/pages/me13-page';
import { ME15NotificationStatusService } from './ME15/data-access/me15-notification-status.service';
import { ME15Page } from './ME15/pages/me15-page';
import { ME16CourseProgressService } from './ME16/data-access/me16-course-progress.service';
import { ME16Page } from './ME16/pages/me16-page';
import { ME17StudentProgressService } from './ME17/data-access/me17-student-progress.service';
import { ME17Page } from './ME17/pages/me17-page';
import { ME18AnalyticsService } from './ME18/data-access/me18-analytics.service';
import { ME18Page } from './ME18/pages/me18-page';

describe('Mentor screens without page-local specs', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('renders ME-05 lecture detail while its request is pending', async () => {
    await expectLoadingScreen(
      ME05Page,
      'mentor/lectures/:lectureId',
      '/mentor/lectures/42',
      ME05LectureDetailService,
      'Đang tải thông tin bài giảng…',
    );
  });

  it('renders ME-06 content tree while its request is pending', async () => {
    await expectLoadingScreen(
      ME06Page,
      'mentor/courses/:courseId/content',
      '/mentor/courses/42/content',
      ME06ContentTreeService,
      'Đang tải cây nội dung…',
    );
  });

  it('renders ME-09 submission list while its request is pending', async () => {
    const root = await expectLoadingScreen(
      ME09Page,
      'mentor/submissions',
      '/mentor/submissions',
      ME09SubmissionsService,
      'Đang tải bài nộp…',
    );
    expect(root.textContent).not.toContain('0 kết quả theo bộ lọc hiện tại');
  });

  it('does not show an ME-09 zero count when the API request fails', async () => {
    const service = { list: vi.fn(() => throwError(() => new Error('request failed'))) };
    const root = await renderScreen(
      ME09Page,
      'mentor/submissions',
      '/mentor/submissions',
      ME09SubmissionsService,
      service,
    );

    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).not.toContain('0 kết quả theo bộ lọc hiện tại');
  });

  it('shows an ME-09 zero count for a successful empty response', async () => {
    const service = { list: vi.fn(() => of(emptySubmissionResponse())) };
    const root = await renderScreen(
      ME09Page,
      'mentor/submissions',
      '/mentor/submissions',
      ME09SubmissionsService,
      service,
    );

    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.textContent).toContain('0 kết quả theo bộ lọc hiện tại');
    expect(root.textContent).toContain('Chưa có bài nộp trong kết quả này');
  });

  it('renders ME-10 submission review while its request is pending', async () => {
    await expectLoadingScreen(
      ME10Page,
      'mentor/submissions/:submissionId',
      '/mentor/submissions/42',
      ME10SubmissionReviewService,
      'Đang tải bài nộp…',
    );
  });

  it('renders ME-11 support inbox while its request is pending', async () => {
    await expectLoadingScreen(
      ME11Page,
      'mentor/support',
      '/mentor/support',
      ME11SupportInboxService,
      'Đang tải yêu cầu hỗ trợ…',
      [{ provide: ME11DiscussionsService, useValue: { list: vi.fn(() => NEVER) } }],
    );
  });

  it('renders ME-13 recipient selection while its request is pending', async () => {
    await expectLoadingScreen(
      ME13Page,
      'mentor/notifications/new/recipients',
      '/mentor/notifications/new/recipients',
      ME13RecipientsService,
      'Đang tải khóa học…',
    );
  });

  it('renders ME-15 notification status while its request is pending', async () => {
    await expectLoadingScreen(
      ME15Page,
      'mentor/notifications/:notificationId/status',
      '/mentor/notifications/42/status',
      ME15NotificationStatusService,
      'Đang tải trạng thái thông báo…',
    );
  });

  it('renders ME-16 course progress while its request is pending', async () => {
    const root = await expectLoadingScreen(
      ME16Page,
      'mentor/courses/:courseId/progress',
      '/mentor/courses/42/progress',
      ME16CourseProgressService,
      'Đang tải tiến độ…',
    );
    expect(root.textContent).not.toContain('0 học viên trong danh sách');
  });

  it('does not show an ME-16 zero count when the API request fails', async () => {
    const service = { progress: vi.fn(() => throwError(() => new Error('request failed'))) };
    const root = await renderScreen(
      ME16Page,
      'mentor/courses/:courseId/progress',
      '/mentor/courses/42/progress',
      ME16CourseProgressService,
      service,
    );

    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.textContent).not.toContain('0 học viên trong danh sách');
  });

  it('shows an ME-16 zero count for a successful empty response', async () => {
    const service = { progress: vi.fn(() => of(emptyCourseProgressResponse())) };
    const root = await renderScreen(
      ME16Page,
      'mentor/courses/:courseId/progress',
      '/mentor/courses/42/progress',
      ME16CourseProgressService,
      service,
    );

    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.textContent).toContain('0 học viên trong danh sách');
    expect(root.textContent).toContain('Chưa có dữ liệu tiến độ');
  });

  it('renders ME-17 student progress while its request is pending', async () => {
    await expectLoadingScreen(
      ME17Page,
      'mentor/courses/:courseId/students/:studentId/progress',
      '/mentor/courses/42/students/73/progress',
      ME17StudentProgressService,
      'Đang tải tiến độ…',
    );
  });

  it('renders ME-18 course analytics while its request is pending', async () => {
    await expectLoadingScreen(
      ME18Page,
      'mentor/courses/:courseId/analytics',
      '/mentor/courses/42/analytics',
      ME18AnalyticsService,
      'Đang tải analytics…',
    );
  });
});

async function expectLoadingScreen(
  component: Type<unknown>,
  routePath: string,
  url: string,
  serviceToken: Type<unknown>,
  statusText: string,
  additionalProviders: Provider[] = [],
): Promise<HTMLElement> {
  const request = vi.fn(() => NEVER);
  const service = new Proxy({}, { get: () => request });

  const root = await renderScreen(component, routePath, url, serviceToken, service, additionalProviders);

  expect(root.querySelector('[role="status"]')?.textContent).toContain(statusText);
  expect(request).toHaveBeenCalled();
  return root;
}

async function renderScreen(
  component: Type<unknown>,
  routePath: string,
  url: string,
  serviceToken: Type<unknown>,
  service: object,
  additionalProviders: Provider[] = [],
): Promise<HTMLElement> {
  await TestBed.configureTestingModule({
    imports: [component],
    providers: [
      provideRouter([{ path: routePath, component }]),
      { provide: serviceToken, useValue: service },
      ...additionalProviders,
    ],
  }).compileComponents();

  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url, component);
  await harness.fixture.whenStable();
  harness.fixture.detectChanges();

  return harness.routeNativeElement as HTMLElement;
}

function emptySubmissionResponse() {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'OK',
    data: { items: [], pagination: { page: 1, size: 20, total: 0, total_pages: 0 } },
    meta: {},
    traceId: 'me09-test',
  };
}

function emptyCourseProgressResponse() {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'OK',
    data: { items: [], pagination: { page: 1, size: 0, total: 0, total_pages: 0 } },
    meta: {},
    traceId: 'me16-test',
  };
}
