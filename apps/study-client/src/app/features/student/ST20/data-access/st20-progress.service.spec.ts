import { HttpParams } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import { ST20ProgressService } from './st20-progress.service';

describe('ST20ProgressService', () => {
  let request: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    request = vi.fn().mockReturnValue(of({ success: true, data: {} }));

    await TestBed.configureTestingModule({
      providers: [ST20ProgressService, { provide: StudentApiService, useValue: { request } }],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('requests API #21 aggregate progress without a client-supplied user identity', () => {
    TestBed.inject(ST20ProgressService).aggregateProgress().subscribe();

    expect(request).toHaveBeenCalledTimes(1);
    const [api, options] = request.mock.calls[0] as [
      typeof STUDY_SERVER_APIS.API_021,
      { params: HttpParams },
    ];
    expect(api).toBe(STUDY_SERVER_APIS.API_021);
    expect(options.params.get('aggregate')).toBe('true');
    expect(options.params.has('user_id')).toBe(false);
  });

  it('requests ACTIVE course summaries from API #20 with the requested page', () => {
    TestBed.inject(ST20ProgressService).activeCourses(3).subscribe();

    expect(request).toHaveBeenCalledTimes(1);
    const [api, options] = request.mock.calls[0] as [
      typeof STUDY_SERVER_APIS.API_020,
      { params: HttpParams },
    ];
    expect(api).toBe(STUDY_SERVER_APIS.API_020);
    expect(options.params.get('page')).toBe('3');
    expect(options.params.get('status')).toBe('ACTIVE');
  });

  it('calls API #38 without a client-supplied user identity', () => {
    TestBed.inject(ST20ProgressService).achievements().subscribe();

    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0]?.[0]).toBe(STUDY_SERVER_APIS.API_038);
  });
});
