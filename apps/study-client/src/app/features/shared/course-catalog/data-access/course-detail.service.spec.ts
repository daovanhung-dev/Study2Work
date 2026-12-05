import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudyApiService } from '../../../../core/http/study-api.service';
import { CourseDetailService } from './course-detail.service';

describe('CourseDetailService', () => {
  it('requests API #08 with the requested course ID', async () => {
    const request = vi.fn(() => of({
      success: true,
      businessCode: 'DESIGN_RESOURCE_RETRIEVED',
      message: 'Retrieved.',
      data: { items: [] },
      traceId: 'test-trace',
    }));
    TestBed.configureTestingModule({
      providers: [
        CourseDetailService,
        { provide: StudyApiService, useValue: { request } },
      ],
    });
    const service = TestBed.inject(CourseDetailService);

    await lastValueFrom(service.getCourse<{ items: unknown[] }>('42'));

    expect(request).toHaveBeenCalledWith(
      STUDY_SERVER_APIS.API_008,
      { pathParams: { course_id: '42' } },
    );

  });
});
