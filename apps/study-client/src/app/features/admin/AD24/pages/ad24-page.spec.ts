import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { AD24ApiService } from '../data-access/ad24-api.service';
import { createAD24DefaultRange, type AD24Filters } from '../models/ad24-report.model';
import { AD24Page } from './ad24-page';

describe('AD24Page', () => {
  let getReport: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    getReport = vi.fn((filters: AD24Filters) => of(reportEnvelope(filters)));
    await TestBed.configureTestingModule({
      imports: [AD24Page],
      providers: [provideRouter([]), { provide: AD24ApiService, useValue: { getReport } }],
    }).compileComponents();
  });

  it('loads the four API #102 metrics and draws the returned daily series', () => {
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(getReport).toHaveBeenCalledWith({ ...createAD24DefaultRange(), segment: '' });
    expect(root.querySelectorAll('.metric-card')).toHaveLength(4);
    expect(root.textContent).toContain('Học viên ghi danh');
    expect(root.textContent).toContain('Lượt hoàn thành khóa học');
    expect(root.textContent).toContain('Chủ đề thảo luận được tạo');
    expect(root.textContent).toContain('Phản hồi thảo luận được tạo');
    expect(Array.from(root.querySelectorAll('.metric-value')).map((node) => node.textContent?.trim())).toEqual([
      '0',
      '8',
      '116',
      '31',
    ]);
    expect(root.querySelectorAll('.timeline-chart polyline')).toHaveLength(4);
    expect(root.querySelectorAll('.series-table-scroll tbody tr')).toHaveLength(30);
    expect(root.textContent).toContain('Diễn biến từng ngày');
  });

  it('sends date and community filters and renders the returned subset', () => {
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();
    fixture.componentInstance.fromDate = '2026-12-01';
    fixture.componentInstance.toDate = '2026-12-12';
    fixture.componentInstance.segment = 'community';
    fixture.componentInstance.applyFilters();
    fixture.detectChanges();

    expect(getReport).toHaveBeenLastCalledWith({
      from: '2026-12-01',
      to: '2026-12-12',
      segment: 'community',
    });
    expect(fixture.componentInstance.filterError).toBe('');
    expect(fixture.componentInstance.report?.period).toEqual({ from: '2026-12-01', to: '2026-12-12' });
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.metric-card')).toHaveLength(2);
    expect(root.textContent).toContain('Chủ đề thảo luận được tạo');
    expect(root.textContent).toContain('Phản hồi thảo luận được tạo');
    expect(root.textContent).not.toContain('Học viên ghi danh');
    expect(root.querySelectorAll('.timeline-chart polyline')).toHaveLength(2);
  });

  it('rejects invalid or reversed date filters before sending a request', () => {
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();
    getReport.mockClear();
    fixture.componentInstance.fromDate = '2026-12-13';
    fixture.componentInstance.toDate = '2026-12-12';
    fixture.componentInstance.applyFilters();
    fixture.detectChanges();

    expect(getReport).not.toHaveBeenCalled();
    expect(fixture.componentInstance.filterError).toBe('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
    expect(fixture.nativeElement.querySelector('.filter-error')?.textContent).toContain('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
  });

  it('rejects date ranges over 366 inclusive days before sending a request', () => {
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();
    getReport.mockClear();
    fixture.componentInstance.fromDate = '2025-01-01';
    fixture.componentInstance.toDate = '2026-01-02';
    fixture.componentInstance.applyFilters();

    expect(getReport).not.toHaveBeenCalled();
    expect(fixture.componentInstance.filterError).toBe('Khoảng ngày tối đa là 366 ngày.');
  });

  it('shows a retryable notice when the report API is unavailable', () => {
    getReport
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 404 })))
      .mockImplementationOnce((filters: AD24Filters) => of(reportEnvelope(filters)));
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Báo cáo này hiện chưa được hỗ trợ.');
    expect(root.querySelectorAll('.metric-card')).toHaveLength(0);
    root.querySelector<HTMLButtonElement>('.report-state button')?.click();
    fixture.detectChanges();

    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelectorAll('.metric-card')).toHaveLength(4);
  });

  it('restores the server default date range when filters are reset', () => {
    const fixture = TestBed.createComponent(AD24Page);
    fixture.detectChanges();
    fixture.componentInstance.fromDate = '2026-12-01';
    fixture.componentInstance.toDate = '2026-12-05';
    fixture.componentInstance.segment = 'learning';
    fixture.componentInstance.resetFilters();

    expect(getReport).toHaveBeenLastCalledWith({ ...createAD24DefaultRange(), segment: '' });
    expect(fixture.componentInstance.fromDate).toBe(createAD24DefaultRange().from);
    expect(fixture.componentInstance.segment).toBe('');
  });
});

function reportEnvelope(filters: AD24Filters): ApiEnvelope<unknown> {
  const metrics = filters.segment === 'learning'
    ? [
        { key: 'unique_enrolled_learners', value: '0', label: 'Học viên ghi danh' },
        { key: 'course_completions', value: '8', label: 'Lượt hoàn thành khóa học' },
      ]
    : filters.segment === 'community'
      ? [
          { key: 'discussion_topics_created', value: '116', label: 'Chủ đề thảo luận được tạo' },
          { key: 'discussion_replies_created', value: '31', label: 'Phản hồi thảo luận được tạo' },
        ]
      : [
          { key: 'unique_enrolled_learners', value: '0', label: 'Học viên ghi danh' },
          { key: 'course_completions', value: '8', label: 'Lượt hoàn thành khóa học' },
          { key: 'discussion_topics_created', value: '116', label: 'Chủ đề thảo luận được tạo' },
          { key: 'discussion_replies_created', value: '31', label: 'Phản hồi thảo luận được tạo' },
        ];

  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Report retrieved.',
    data: {
      period: { from: filters.from, to: filters.to },
      metrics,
      series: createSeries(filters, metrics),
      generated_at: '2026-12-12T08:00:00Z',
    },
    meta: {},
    traceId: 'trace-ad24',
  };
}

function createSeries(
  filters: AD24Filters,
  metrics: readonly { key: string; value: string; label: string }[],
): readonly { date: string; metrics: readonly { key: string; value: string; label: string }[] }[] {
  const from = Date.parse(`${filters.from}T00:00:00.000Z`);
  const to = Date.parse(`${filters.to}T00:00:00.000Z`);
  const points = [];
  for (let timestamp = from; timestamp <= to; timestamp += 86_400_000) {
    points.push({
      date: new Date(timestamp).toISOString().slice(0, 10),
      metrics: metrics.map((metric) => ({ ...metric, value: '1' })),
    });
  }
  return points;
}
