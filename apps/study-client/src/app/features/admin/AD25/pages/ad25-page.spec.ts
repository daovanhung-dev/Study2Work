import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AD25ApiService } from '../data-access/ad25-api.service';
import type {
  AD25ExportFilters,
  AD25ExportFormat,
  AD25ExportOperation,
} from '../models/ad25-export.models';
import { AD25Page } from './ad25-page';

const failedOperation: AD25ExportOperation = {
  id: '00000000-0000-4000-8000-000000000000',
  kind: 'COMMUNITY_IMPACT_EXPORT',
  status: 'FAILED',
  submittedAt: '2026-12-12T00:00:00Z',
  updatedAt: '2026-12-12T00:00:00Z',
  completedAt: null,
  result: null,
};

describe('AD25Page', () => {
  let submitted: { readonly filters: AD25ExportFilters; readonly format: AD25ExportFormat }[];
  let requestOperation: AD25ExportOperation;
  let operationLookupResult: AD25ExportOperation;
  let operationLookupCount: number;

  beforeEach(async () => {
    submitted = [];
    requestOperation = failedOperation;
    operationLookupResult = failedOperation;
    operationLookupCount = 0;
    await TestBed.configureTestingModule({
      imports: [AD25Page],
      providers: [
        provideRouter([]),
        {
          provide: AD25ApiService,
          useValue: {
            requestExport: (filters: AD25ExportFilters, format: AD25ExportFormat) => {
              submitted.push({ filters, format });
              return of(requestOperation);
            },
            getOperation: (_operationId: string) => {
              operationLookupCount += 1;
              return of(operationLookupResult);
            },
          },
        },
      ],
    }).compileComponents();
  });

  afterEach(() => vi.useRealTimers());

  it('omits the segment for all and preserves each selected segment in export filters', () => {
    const fixture = TestBed.createComponent(AD25Page);
    fixture.detectChanges();
    const page = fixture.componentInstance;
    const { from, to } = page.periodRange();

    page.setSegment('all');
    page.submitExport();
    page.setSegment('learning');
    page.submitExport();
    page.setSegment('community');
    page.submitExport();

    expect(submitted).toEqual([
      { filters: { from, to }, format: 'CSV' },
      { filters: { from, to, segment: 'learning' }, format: 'CSV' },
      { filters: { from, to, segment: 'community' }, format: 'CSV' },
    ]);
    fixture.destroy();
  });

  it('shows a download link only for a completed operation with an HTTP(S) asset', () => {
    const downloadUrl = 'https://storage.example.test/reports/community-impact.csv?token=qa';
    requestOperation = completedOperation(downloadUrl, new Date(Date.now() + 60 * 60 * 1000).toISOString());

    const fixture = TestBed.createComponent(AD25Page);
    fixture.detectChanges();
    fixture.componentInstance.submitExport();
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('a.download-button') as HTMLAnchorElement | null;
    expect(link?.href).toBe(downloadUrl);
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toContain('noopener');
    fixture.destroy();
  });

  it('does not render a download link for an unsafe URL from the operation result', () => {
    requestOperation = completedOperation('javascript:alert(1)', new Date(Date.now() + 60 * 60 * 1000).toISOString());

    const fixture = TestBed.createComponent(AD25Page);
    fixture.detectChanges();
    fixture.componentInstance.submitExport();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('a.download-button')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Tệp đã hoàn tất nhưng chưa có liên kết tải');
    fixture.destroy();
  });

  it('refreshes the signed link after its five-minute client validity window expires', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-14T04:00:00.000Z'));
    const oldUrl = 'https://storage.example.test/reports/old.csv?token=old';
    const refreshedUrl = 'https://storage.example.test/reports/new.csv?token=new';
    requestOperation = completedOperation(oldUrl, new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString());
    operationLookupResult = completedOperation(refreshedUrl, new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString());

    const fixture = TestBed.createComponent(AD25Page);
    fixture.detectChanges();
    const page = fixture.componentInstance;
    page.submitExport();
    expect(page.downloadUrl()).toBe(oldUrl);

    vi.advanceTimersByTime(5 * 60 * 1000);
    expect(page.downloadUrl()).toBeNull();

    page.refreshDownloadLink();
    fixture.detectChanges();
    expect(operationLookupCount).toBe(1);
    expect(page.downloadUrl()).toBe(refreshedUrl);
    fixture.destroy();
  });
});

function completedOperation(downloadUrl: string, expiresAt: string): AD25ExportOperation {
  return {
    ...failedOperation,
    status: 'COMPLETED',
    completedAt: '2026-12-14T04:00:00Z',
    result: { format: 'CSV', expires_at: expiresAt, download_url: downloadUrl },
  };
}
