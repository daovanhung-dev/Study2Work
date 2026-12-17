import { ActivatedRoute, Navigation, Router, convertToParamMap, provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AD07ApiService } from '../data-access/ad07-api.service';
import { AD07Page } from './ad07-page';

describe('AD07Page', () => {
  afterEach(() => vi.restoreAllMocks());

  async function createPage(courseCreated: boolean, status = 'DRAFT') {
    const paramMap = convertToParamMap({ courseId: '77' });
    await TestBed.configureTestingModule({
      imports: [AD07Page],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(paramMap), snapshot: { paramMap } },
        },
        {
          provide: AD07ApiService,
          useValue: {
            getCourse: vi.fn().mockReturnValue(of({
              success: true,
              businessCode: 'DESIGN_RESOURCE_RETRIEVED',
              data: {
                items: [{
                  id: 77,
                  title: 'Created course',
                  description: null,
                  thumbnail_url: null,
                  status,
                  mentor: { id: 8, full_name: 'Active Mentor', avatar_url: null },
                  category_id: null,
                  review_reason: status === 'REJECTED' ? 'Bổ sung nguồn tài liệu.' : null,
                  images: [{
                    id: '5001',
                    name: 'cover.jpg',
                    url: 'https://cdn.example.test/cover.jpg',
                    content_type: 'image/jpeg',
                    size_bytes: 123,
                    status: 'UPLOADED',
                  }],
                  lessons: [{
                    id: 91,
                    course_id: 77,
                    title: 'Bài học đầu tiên',
                    content: 'Nội dung đầy đủ.',
                    video_url: 'https://cdn.example.test/s2w.mp4',
                    order: 1,
                    status: 'PUBLISHED',
                    assets: [{
                      id: 'asset-1',
                      name: 's2w.mp4',
                      url: 'https://cdn.example.test/s2w.mp4',
                      content_type: 'video/mp4',
                      size_bytes: 128,
                      status: 'ACTIVE',
                    }],
                  }],
                }],
                pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
              },
              message: 'Course retrieved.',
              meta: {},
              traceId: 'test-trace',
            })),
            decideCourse: vi.fn().mockReturnValue(of({
              success: true,
              businessCode: 'DESIGN_RESOURCE_UPDATED',
              data: { id: 77, status: 'PUBLISHED', review_reason: null },
              message: 'Course approved and published.',
              meta: {},
              traceId: 'test-trace',
            })),
          },
        },
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    vi.spyOn(router, 'getCurrentNavigation').mockReturnValue(
      (courseCreated ? { extras: { state: { courseCreated: true } } } : null) as unknown as Navigation | null,
    );
    const fixture = TestBed.createComponent(AD07Page);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  it('announces that a newly created draft course opened from AD-06', async () => {
    const fixture = await createPage(true);
    const root = fixture.nativeElement as HTMLElement;
    const notice = root.querySelector('.create-success-notice');

    expect(notice?.textContent).toContain('Khóa học đã được tạo thành công ở trạng thái Nháp.');
    expect(notice?.querySelector<HTMLButtonElement>('button')?.getAttribute('aria-label')).toBe('Đóng thông báo tạo khóa học');
    notice?.querySelector<HTMLButtonElement>('button')?.click();
    fixture.detectChanges();
    expect(root.querySelector('.create-success-notice')).toBeNull();
  });

  it('does not show the create notice when the navigation has no create state', async () => {
    const fixture = await createPage(false);

    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain(
      'Khóa học đã được tạo thành công ở trạng thái Nháp.',
    );
  });

  it('shows the course lessons and video to the Admin reviewer', async () => {
    const fixture = await createPage(false, 'PENDING_REVIEW');
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.review-lesson')?.textContent).toContain('Bài học đầu tiên');
    expect(root.querySelector<HTMLVideoElement>('video source')?.getAttribute('src')).toBe('https://cdn.example.test/s2w.mp4');
    expect(root.querySelector('.course-image-gallery__item img')?.getAttribute('alt')).toBe(
      'Ảnh bìa: cover.jpg',
    );
    expect(root.textContent).toContain('Duyệt và xuất bản');
  });

  it('requires an explicit rejection reason and sends it to the decision API', async () => {
    const fixture = await createPage(false, 'PENDING_REVIEW');
    const root = fixture.nativeElement as HTMLElement;
    const api = TestBed.inject(AD07ApiService);
    vi.mocked(api.decideCourse).mockReturnValue(of({
      success: true,
      businessCode: 'DESIGN_RESOURCE_UPDATED',
      data: { id: 77, status: 'REJECTED', review_reason: 'Bổ sung trích dẫn và ví dụ thực hành.' },
      message: 'Course rejected.',
      meta: {},
      traceId: 'test-trace',
    }));
    const rejectButton = root.querySelector<HTMLButtonElement>('.course-review-reject');

    rejectButton?.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Vui lòng nhập lý do từ chối');
    expect(api.decideCourse).not.toHaveBeenCalled();

    const reason = root.querySelector<HTMLTextAreaElement>('#course-rejection-reason');
    if (!reason || !rejectButton) throw new Error('Expected review controls to be rendered.');
    reason.value = '  Bổ sung trích dẫn và ví dụ thực hành.  ';
    reason.dispatchEvent(new Event('input'));
    rejectButton.click();
    fixture.detectChanges();

    expect(api.decideCourse).toHaveBeenCalledWith('77', {
      decision: 'REJECT',
      reason: 'Bổ sung trích dẫn và ví dụ thực hành.',
    });
    expect(root.textContent).toContain('Khóa học đã bị từ chối. Lý do đã được lưu cho giáo viên.');
  });

  it('publishes a pending course after Admin approval', async () => {
    const fixture = await createPage(false, 'PENDING_REVIEW');
    const root = fixture.nativeElement as HTMLElement;
    const api = TestBed.inject(AD07ApiService);

    root.querySelector<HTMLButtonElement>('.course-review-approve')?.click();
    fixture.detectChanges();

    expect(api.decideCourse).toHaveBeenCalledWith('77', { decision: 'APPROVE' });
    expect(root.textContent).toContain('Khóa học đã được duyệt và xuất bản.');
    expect(root.textContent).not.toContain('course-rejection-reason');
  });
});
