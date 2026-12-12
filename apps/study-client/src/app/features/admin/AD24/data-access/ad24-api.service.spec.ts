import { HttpParams } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { StudyApiDescriptor } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { StudyApiRequestOptions } from '../../../../core/http/study-api.service';
import { AD24ApiService } from './ad24-api.service';

describe('AD24ApiService', () => {
  let adminGet: ReturnType<typeof vi.fn>;
  let service: AD24ApiService;

  beforeEach(() => {
    adminGet = vi.fn((_api: StudyApiDescriptor, _options: StudyApiRequestOptions) => of({ success: true }));
    TestBed.configureTestingModule({
      providers: [AD24ApiService, { provide: AdminApiService, useValue: { get: adminGet } }],
    });
    service = TestBed.inject(AD24ApiService);
  });

  it('sends supported date and segment filters to API #102', () => {
    service.getReport({ from: '2026-12-01', to: '2026-12-12', segment: 'community' }).subscribe();

    expect(adminGet).toHaveBeenCalledOnce();
    const [descriptor, options] = adminGet.mock.calls[0];
    const params = options.params as HttpParams;
    expect(descriptor).toBe(STUDY_SERVER_APIS.API_102);
    expect(params.get('from')).toBe('2026-12-01');
    expect(params.get('to')).toBe('2026-12-12');
    expect(params.get('segment')).toBe('community');
  });

  it('omits segment when all report metrics are requested', () => {
    service.getReport({ from: '2026-12-01', to: '2026-12-12', segment: '' }).subscribe();

    const [, options] = adminGet.mock.calls[0];
    expect((options.params as HttpParams).get('segment')).toBeNull();
  });
});
