import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { MentorContent } from '../../shared/models/mentor-api.models';
import { ME06ContentTreeService } from '../data-access/me06-content-tree.service';
import { ME06Page } from './me06-page';

describe('ME06Page', () => {
  it('opens lesson references in ME-05 and keeps generic Content actions', async () => {
    const lessonReference: MentorContent = {
      id: 81,
      course_id: 7,
      content_type: 'LESSON',
      title: 'Bài giảng mới',
      payload: { lecture_id: '9007199254740993' },
      status: 'PUBLISHED',
      parent_id: null,
      order: 0,
    };
    const regularContent: MentorContent = {
      id: 82,
      course_id: 7,
      content_type: 'MODULE',
      title: 'Chương học',
      payload: {},
      status: 'PENDING_REVIEW',
      parent_id: null,
      order: 1,
    };
    const list = vi.fn(() => of(successEnvelope([lessonReference, regularContent])));

    await TestBed.configureTestingModule({
      imports: [ME06Page],
      providers: [
        provideRouter([{ path: 'mentor/courses/:courseId/content', component: ME06Page }]),
        { provide: ME06ContentTreeService, useValue: { list } },
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/courses/7/content', ME06Page);
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement as HTMLElement;
    expect(list).toHaveBeenCalledWith('7');
    expect(root.textContent).toContain('Bài giảng mới');
    expect(root.querySelector('a[href="/mentor/lectures/9007199254740993"]')?.textContent)
      .toContain('Xem bài giảng');
    expect(root.querySelector('a[href="/mentor/courses/7/content/81"]')).toBeNull();
    expect(root.querySelector('a[href="/mentor/content/81/actions"]')).toBeNull();
    expect(root.querySelector('a[href="/mentor/courses/7/content/82"]')?.textContent)
      .toContain('Sửa');
    expect(root.querySelector('a[href="/mentor/content/82/actions"]')?.textContent)
      .toContain('Hành động');
  });
});

/** Dựng envelope thành công tối thiểu cho API #49 trong kiểm thử ME-06. */
function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Loaded.',
    data,
    meta: {},
    traceId: 'me06-test',
  };
}
