import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Observable, Subject, of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { AD01ActivityService } from '../data-access/ad01-activity.service';
import { AD01ReportService } from '../data-access/ad01-report.service';
import { AD01SystemHealthService } from '../data-access/ad01-system-health.service';
import { createAD01DateRange } from '../models/ad01-report.model';
import type { AD01DateRange } from '../models/ad01-report.model';
import { AD01Page } from './ad01-page';
import { AD01InsightsService } from '../data-access/ad01-insights.service';

describe('AD01Page', () => {
  let getSummary: ReturnType<typeof vi.fn>;
  let getRecent: ReturnType<typeof vi.fn>;
  let getLearningProgress: ReturnType<typeof vi.fn>;
  let getSystemHealth: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    getSummary = vi.fn((range: AD01DateRange) => of(reportEnvelope(range)));
    getRecent = vi.fn(() => of(activityEnvelope([])));
    getLearningProgress = vi.fn(() => of(progressEnvelope(sampleLearningProgress())));
    getSystemHealth = vi.fn(() => of(systemHealthEnvelope()));
    await TestBed.configureTestingModule({
      imports: [AD01Page],
      providers: [
        provideRouter([]),
        { provide: AD01ReportService, useValue: { getSummary } },
        { provide: AD01ActivityService, useValue: { getRecent } },
        { provide: AD01SystemHealthService, useValue: { getSystemHealth } },
        {
          provide: AD01InsightsService,
          useValue: {
            getLearnerAccounts: () => of(directoryEnvelope()),
            getCourses: () => of(directoryEnvelope()),
            getLearningSummary: (range: AD01DateRange) => of(completionEnvelope(range)),
            getLearningProgress,
          },
        },
      ],
    }).compileComponents();
  });

  it('loads the default 30-day period and maps the four API metrics', () => {
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    expect(getSummary).toHaveBeenCalledWith(createAD01DateRange('last30'));
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.metric-card')).toHaveLength(4);
    expect(root.textContent).toContain('Tài khoản được tạo');
    expect(root.textContent).toContain('Lượt ghi danh được tạo');
    expect(root.textContent).toContain('Bản ghi thảo luận được tạo');
    expect(Array.from(root.querySelectorAll('.metric-value')).map((node) => node.textContent?.trim())).toEqual([
      '1.200',
      '8',
      '116',
      '31',
    ]);
    expect(root.querySelector('.context-status')?.textContent).toContain('Báo cáo kỳ đã cập nhật');
    expect(root.querySelector('#services-title')?.textContent).toContain('Tình trạng dịch vụ');
    expect(root.querySelectorAll('.service-health-row')).toHaveLength(4);
    expect(root.textContent).toContain('Cơ sở dữ liệu sẵn sàng.');
    expect(getSystemHealth).toHaveBeenCalledTimes(1);
  });

  it('uses inclusive Vietnam calendar dates for today, seven days and thirty days', () => {
    const now = new Date('2026-11-21T17:30:00.000Z');

    expect(createAD01DateRange('today', now)).toEqual({ from: '2026-11-22', to: '2026-11-22' });
    expect(createAD01DateRange('last7', now)).toEqual({ from: '2026-11-16', to: '2026-11-22' });
    expect(createAD01DateRange('last30', now)).toEqual({ from: '2026-10-24', to: '2026-11-22' });
  });

  it('renders the current learning-progress snapshot and reconciled status percentages', () => {
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(getLearningProgress).toHaveBeenCalledTimes(1);
    expect(root.querySelector('#progress-title')?.textContent).toContain('Tiến độ học tập');
    expect(root.textContent).toContain('12');
    expect(root.textContent).toContain('64,3%');
    expect(root.textContent).toContain('Chưa bắt đầu');
    expect(root.textContent).toContain('Đang học');
    expect(root.querySelectorAll('.progress-row progress')).toHaveLength(3);
    expect(root.querySelector('.progress-row progress')?.getAttribute('value')).toBe('21.4');
  });

  it('rejects learning-progress totals that do not reconcile', () => {
    getLearningProgress.mockReturnValueOnce(of(progressEnvelope({
      ...sampleLearningProgress(),
      completed: 1,
    })));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.progress-message--error')?.textContent).toContain('chưa đúng định dạng');
    expect(root.querySelector('.progress-breakdown')).toBeNull();
  });

  it('requests the selected period and refreshes the same period on demand', () => {
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    root.querySelector<HTMLButtonElement>('[aria-label="Khoảng thời gian báo cáo"] button:nth-child(2)')?.click();
    fixture.detectChanges();
    expect(getSummary).toHaveBeenLastCalledWith(createAD01DateRange('last7'));

    root.querySelector<HTMLButtonElement>('.refresh-button')?.click();
    fixture.detectChanges();
    expect(getSummary).toHaveBeenCalledTimes(3);
    expect(getSummary).toHaveBeenLastCalledWith(createAD01DateRange('last7'));
    expect(getRecent).toHaveBeenCalledTimes(2);
  });

  it('shows no placeholder metrics while the API response is loading', () => {
    const pendingResponse = new Subject<ApiEnvelope<unknown>>();
    getSummary.mockImplementation(() => pendingResponse as Observable<ApiEnvelope<unknown>>);
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.context-status')?.textContent).toContain('Đang tải báo cáo kỳ');
    expect(root.querySelectorAll('.metric-card')).toHaveLength(0);

    pendingResponse.next(reportEnvelope(createAD01DateRange('last30')));
    fixture.detectChanges();
    expect(root.querySelector('.context-status')?.textContent).toContain('Báo cáo kỳ đã cập nhật');
    expect(root.querySelectorAll('.metric-card')).toHaveLength(4);
  });

  it('shows a retryable error and recovers after a successful retry', () => {
    getSummary
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 403 })))
      .mockReturnValueOnce(of(reportEnvelope(createAD01DateRange('last30'))));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('không có quyền xem báo cáo');
    root.querySelector<HTMLButtonElement>('.report-error button')?.click();
    fixture.detectChanges();

    expect(getSummary).toHaveBeenCalledTimes(2);
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelector('.context-status')?.textContent).toContain('Báo cáo kỳ đã cập nhật');
  });

  it('shows a retryable system-health error without hiding safe shortcuts', () => {
    getSystemHealth
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 503 })))
      .mockReturnValueOnce(of(systemHealthEnvelope()));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLButtonElement>('.activity-refresh')?.disabled).toBe(false);
    expect(root.textContent).toContain('Chưa có hoạt động trong 24 giờ qua');
    expect(root.querySelector('.services-panel [role="alert"]')?.textContent).toContain('Chưa thể tải tình trạng dịch vụ');
    root.querySelector<HTMLButtonElement>('.services-panel .activity-retry')?.click();
    fixture.detectChanges();
    expect(getSystemHealth).toHaveBeenCalledTimes(2);
    expect(root.querySelectorAll('.service-health-row')).toHaveLength(4);
    const shortcuts = Array.from(root.querySelectorAll<HTMLAnchorElement>('.shortcut-card[href]'));
    expect(shortcuts.map((link) => link.getAttribute('href'))).toEqual([
      '/admin/users',
      '/admin/courses',
      '/admin/content/pending',
    ]);
  });

  it('renders degraded dependency statuses and refreshes on demand', () => {
    getSystemHealth
      .mockReturnValueOnce(of(systemHealthEnvelope('DEGRADED')))
      .mockReturnValueOnce(of(systemHealthEnvelope()));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.services-panel .state-label--warning')?.textContent).toContain('Cần kiểm tra');
    expect(root.querySelector('[data-status="NOT_CONFIGURED"]')?.textContent).toContain('Chưa cấu hình');
    root.querySelector<HTMLButtonElement>('.services-panel .activity-refresh')?.click();
    fixture.detectChanges();
    expect(getSystemHealth).toHaveBeenCalledTimes(2);
    expect(root.querySelector('.services-panel .state-label--warning')).toBeNull();
  });

  it('renders a populated activity feed with actor, target and status transition', () => {
    getRecent.mockReturnValueOnce(of(activityEnvelope([sampleActivity()])));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.activity-item')).toHaveLength(1);
    expect(root.textContent).toContain('Thay đổi trạng thái khóa học');
    expect(root.textContent).toContain('Đại số tuyến tính');
    expect(root.textContent).toContain('Mai Nguyen');
    expect(root.textContent).toContain('Bản nháp');
    expect(root.textContent).toContain('Đã xuất bản');
  });

  it('shows independent activity loading state until API #106 responds', () => {
    const pendingResponse = new Subject<ApiEnvelope<unknown>>();
    getRecent.mockReturnValueOnce(pendingResponse as Observable<ApiEnvelope<unknown>>);
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.activity-state[role="status"]')?.textContent).toContain('Đang tải hoạt động');

    pendingResponse.next(activityEnvelope([sampleActivity()]));
    fixture.detectChanges();
    expect(root.querySelectorAll('.activity-item')).toHaveLength(1);
  });

  it('shows a retryable activity error without hiding report metrics', () => {
    getRecent
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 500 })))
      .mockReturnValueOnce(of(activityEnvelope([sampleActivity()])));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.activity-state--error')?.textContent).toContain('Chưa thể tải hoạt động');
    expect(root.querySelectorAll('.metric-card')).toHaveLength(4);
    root.querySelector<HTMLButtonElement>('.activity-retry')?.click();
    fixture.detectChanges();

    expect(getRecent).toHaveBeenCalledTimes(2);
    expect(root.querySelector('.activity-state--error')).toBeNull();
    expect(root.querySelectorAll('.activity-item')).toHaveLength(1);
  });

  it('rejects malformed activity projection and exposes only a safe retry state', () => {
    const malformed = sampleActivity();
    malformed['target_type'] = 'LESSON';
    getRecent.mockReturnValueOnce(of(activityEnvelope([malformed])));
    const fixture = TestBed.createComponent(AD01Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.activity-state--error')?.textContent).toContain('không đúng định dạng');
    expect(root.querySelectorAll('.activity-item')).toHaveLength(0);
  });
});

function reportEnvelope(period: AD01DateRange): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Report summary retrieved.',
    data: {
      period,
      metrics: [
        { key: 'user_records_created', value: '1200', label: 'Tài khoản được tạo' },
        { key: 'course_records_created', value: '8', label: 'Khóa học được tạo' },
        { key: 'enrollment_records_created', value: '116', label: 'Lượt ghi danh được tạo' },
        { key: 'discussion_records_created', value: '31', label: 'Bản ghi thảo luận được tạo' },
      ],
      generated_at: '2026-11-22T00:00:00Z',
    },
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}

function activityEnvelope(data: unknown[]): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Recent activity retrieved.',
    data,
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}

function sampleActivity(): Record<string, unknown> {
  return {
    id: 'course_status_changed:21',
    activity_type: 'COURSE_STATUS_CHANGED',
    actor_name: 'Mai Nguyen',
    target_type: 'COURSE',
    target_id: '42',
    target_name: 'Đại số tuyến tính',
    previous_status: 'DRAFT',
    new_status: 'PUBLISHED',
    occurred_at: '2026-12-12T07:00:00+00:00',
  };
}

function directoryEnvelope(): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Directory retrieved.',
    data: { items: [], pagination: { page: 1, size: 20, total: 0, total_pages: 0 } },
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}

function completionEnvelope(range: AD01DateRange): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Learning report retrieved.',
    data: {
      period: { ...range, segment: 'learning' },
      metrics: [{ key: 'course_completions', value: '17', label: 'Lượt hoàn thành' }],
      generated_at: '2026-11-22T00:00:00Z',
    },
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}

function sampleLearningProgress() {
  return {
    active_learners: 9,
    lesson_assignments: 14,
    not_started: 3,
    in_progress: 2,
    completed: 9,
    generated_at: '2026-12-14T07:00:00Z',
  };
}

function progressEnvelope(data: unknown): ApiEnvelope<unknown> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Learning progress retrieved.',
    data,
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}

function systemHealthEnvelope(overallStatus: 'HEALTHY' | 'DEGRADED' = 'HEALTHY'): ApiEnvelope<unknown> {
  const unavailableStatus = overallStatus === 'HEALTHY' ? 'AVAILABLE' : 'NOT_CONFIGURED';
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'System health retrieved.',
    data: {
      checked_at: '2026-12-17T03:00:00Z',
      overall_status: overallStatus,
      checks: [
        { key: 'study_api', name: 'Study API', status: 'AVAILABLE', message: 'Study Server phản hồi.' },
        { key: 'database', name: 'Cơ sở dữ liệu', status: 'AVAILABLE', message: 'Cơ sở dữ liệu sẵn sàng.' },
        { key: 'sowi', name: 'Sowi / Ollama', status: unavailableStatus, message: 'Sowi/Ollama sẵn sàng.' },
        { key: 'object_storage', name: 'Object Storage', status: 'AVAILABLE', message: 'Object Storage sẵn sàng.' },
      ],
    },
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}
