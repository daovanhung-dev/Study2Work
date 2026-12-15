import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ME07ContentEditorService } from '../data-access/me07-content-editor.service';
import type { MentorContent } from '../../shared/models/mentor-api.models';
import { ME07Page } from './me07-page';

describe('ME07Page', () => {
  let editor: {
    list: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    editor = { list: vi.fn(), create: vi.fn(), update: vi.fn() };
    editor.list.mockReturnValue(of(apiEnvelope([content()])));

    await TestBed.configureTestingModule({
      imports: [ME07Page],
      providers: [
        provideRouter([
          { path: 'mentor/courses/:courseId/content/new', component: ME07Page },
          { path: 'mentor/courses/:courseId/content/:contentId', component: ME07Page },
        ]),
        { provide: ME07ContentEditorService, useValue: editor },
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('shows the create gate without presenting an editable form or calling #50', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/courses/8/content/new', ME07Page);

    const root = harness.routeNativeElement as HTMLElement;
    expect(editor.list).toHaveBeenCalledWith('8');
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('input')).toBeNull();
    expect(root.querySelector('a[href="/mentor/courses/8/content"]')?.textContent)
      .toContain('Về cây nội dung');
    expect(root.textContent?.toLowerCase()).toContain('việc tạo hoặc chỉnh sửa đang tạm khóa');
    expect(editor.create).not.toHaveBeenCalled();
    expect(editor.update).not.toHaveBeenCalled();
  });

  it('shows existing content as read-only information and never sends #51', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/courses/8/content/17', ME07Page);

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelector('input')).toBeNull();
    expect(root.textContent).toContain('Lesson content');
    expect(root.textContent).toContain('Chưa thể chỉnh sửa nội dung');
    expect(editor.update).not.toHaveBeenCalled();
    expect(editor.create).not.toHaveBeenCalled();
  });
});

function content(): MentorContent {
  return {
    id: '17',
    course_id: '8',
    content_type: 'lesson',
    title: 'Lesson content',
    payload: { text: 'not rendered by the gated editor' },
    status: 'PENDING_REVIEW',
    parent_id: null,
    order: 1,
  };
}

function apiEnvelope<T>(data: T) {
  return { success: true, businessCode: 'DESIGN_RESOURCE_RETRIEVED', message: '', data, meta: {}, traceId: 'me07-test' };
}
