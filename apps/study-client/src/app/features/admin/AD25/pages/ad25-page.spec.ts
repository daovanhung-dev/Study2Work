import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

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

  beforeEach(async () => {
    submitted = [];
    await TestBed.configureTestingModule({
      imports: [AD25Page],
      providers: [
        provideRouter([]),
        {
          provide: AD25ApiService,
          useValue: {
            requestExport: (filters: AD25ExportFilters, format: AD25ExportFormat) => {
              submitted.push({ filters, format });
              return of(failedOperation);
            },
            getOperation: (_operationId: string) => of(failedOperation),
          },
        },
      ],
    }).compileComponents();
  });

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
});
