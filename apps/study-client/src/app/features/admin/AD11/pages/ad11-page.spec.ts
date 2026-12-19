import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminContent } from '../../admin-api.models';
import { AD11Page } from './ad11-page';

describe('AD11Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ contentId: '77' }));
    await TestBed.configureTestingModule({
      imports: [AD11Page],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: routeParams.asObservable() } },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads Content through #79 and renders its supported fields and payload as text', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Đang tải nội dung…');
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/content/77');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');

    const item = content({
      payload: {
        html: '<img src=x onerror="alert(1)"><script>alert(1)</script>',
        nested: { label: 'plain text' },
      },
    });
    request.flush(successEnvelope(item));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const metadata = root.querySelector('dl.metadata-grid');
    expect(root.textContent).toContain('Nội dung bài học');
    expect(root.querySelector('nav[aria-label="Đường dẫn kiểm duyệt"]')?.textContent).toContain('Hàng đợi chờ duyệt');
    expect(root.querySelector('nav[aria-label="Đường dẫn kiểm duyệt"]')?.textContent).not.toContain('Hàng chờ chờ duyệt');
    expect(metadata?.textContent).toContain('Mã nội dung');
    expect(metadata?.textContent).toContain('DRAFT');
    expect(metadata?.textContent).not.toContain('Payload');
    expect(root.querySelector('pre')?.textContent).toBe(JSON.stringify(item.payload, null, 2));
    expect(root.querySelector('img, script, iframe, video, audio')).toBeNull();
    http.expectNone((candidate) => candidate.method !== 'GET');
  });

  it('renders LESSON Markdown, attachments, and native video controls before review', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const preview = {
      id: 42,
      course_id: 19,
      title: 'Nội dung bài học',
      content: '# Bài học\n<script>alert(1)</script>',
      video_url: null,
      order: 0,
      status: 'PENDING_REVIEW',
      assets: [
        {
          id: '8001',
          name: 'lesson.mp4',
          url: 'https://cdn.example.test/lesson.mp4',
          content_type: 'video/mp4',
          size_bytes: 2048,
          status: 'UPLOADED',
        },
        {
          id: '8002',
          name: 'notes.pdf',
          url: 'https://cdn.example.test/notes.pdf',
          content_type: 'application/pdf',
          size_bytes: 256,
          status: 'UPLOADED',
        },
      ],
    };
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({
      content_type: 'LESSON',
      status: 'PENDING_REVIEW',
      lesson_preview: preview,
    })));
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 150));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const video = root.querySelector<HTMLVideoElement>('video');
    expect(root.querySelector('.lesson-review-preview .study-markdown-content h1')?.textContent).toBe('Bài học');
    expect(root.querySelector('script')).toBeNull();
    expect(video?.hasAttribute('controls')).toBe(true);
    expect(video?.getAttribute('preload')).toBe('metadata');
    expect(video?.querySelector('source')?.getAttribute('src')).toBe('https://cdn.example.test/lesson.mp4');
    expect(root.querySelector('.lesson-review-assets')?.textContent).toContain('notes.pdf');
    expect(root.querySelector('.lesson-review-assets a')?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('plays a legacy Lesson video_url when no uploaded video asset exists', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({
      content_type: 'LESSON',
      status: 'PENDING_REVIEW',
      lesson_preview: { ...lessonPreview(), video_url: 'https://cdn.example.test/legacy.mp4' },
    })));
    fixture.detectChanges();

    const player = (fixture.nativeElement as HTMLElement).querySelector('video');
    expect(player).not.toBeNull();
    expect(player?.querySelector('source')?.getAttribute('src')).toBe('https://cdn.example.test/legacy.mp4');
    expect(player?.hasAttribute('controls')).toBe(true);
  });

  it('keeps decisions disabled when the returned content is not pending review', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const reason = root.querySelector<HTMLTextAreaElement>('#decision-reason');
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('.decision-panel button')];
    expect(reason).toBeNull();
    expect(buttons.filter((button) => button.classList.contains('decision-button'))).toHaveLength(0);
    expect(root.textContent).toContain('Chỉ nội dung đang chờ duyệt mới có thể nhận quyết định.');
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('approves a pending content item only after explicit confirmation and validates the result', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({ status: 'PENDING_REVIEW' })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.decision-button:not(.decision-button--danger)')?.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Bài giảng được xuất bản sau khi Admin phê duyệt.');
    http.expectNone((candidate) => candidate.method === 'PATCH');

    root.querySelector<HTMLButtonElement>('.decision-confirm:not(.decision-confirm--danger)')?.click();
    fixture.detectChanges();
    const request = http.expectOne('/api/v1/admin/content/77/approve');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toBeNull();
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(updatedEnvelope(content({ status: 'APPROVED' })));
    fixture.detectChanges();

    expect(root.querySelector('.review-lock')?.textContent).toContain('Đã phê duyệt');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Nội dung đã chuyển sang trạng thái Đã phê duyệt.');
    expect([...root.querySelectorAll<HTMLButtonElement>('.decision-panel button')].filter((button) => button.classList.contains('decision-button')).every((button) => button.disabled)).toBe(true);
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('publishes a LESSON immediately after Admin approval', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({
      content_type: 'LESSON',
      status: 'PENDING_REVIEW',
      lesson_preview: lessonPreview(),
    })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.decision-button:not(.decision-button--danger)')?.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Bài giảng sẽ được xuất bản ngay sau khi phê duyệt.');
    root.querySelector<HTMLButtonElement>('.decision-confirm:not(.decision-confirm--danger)')?.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/content/77/approve').flush(updatedEnvelope(content({
      content_type: 'LESSON',
      status: 'PUBLISHED',
    })));
    fixture.detectChanges();

    expect(root.querySelector('.review-lock')?.textContent).toContain('Đã xuất bản');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('đã được Admin phê duyệt và xuất bản');
  });

  it('requires a nonblank rejection reason, trims it, and stores it only after confirmation', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({ status: 'PENDING_REVIEW' })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const reason = root.querySelector<HTMLTextAreaElement>('#decision-reason');
    const rejectButton = root.querySelector<HTMLButtonElement>('.decision-button--danger');
    expect(reason?.disabled).toBe(false);
    expect(rejectButton?.disabled).toBe(true);

    reason!.value = '   ';
    reason!.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(rejectButton?.disabled).toBe(true);

    reason!.value = '  Thiếu dẫn chứng cho đáp án.  ';
    reason!.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(rejectButton?.disabled).toBe(false);
    rejectButton?.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('không gửi thông báo cho giảng viên');
    http.expectNone((candidate) => candidate.method === 'PATCH');

    root.querySelector<HTMLButtonElement>('.decision-confirm--danger')?.click();
    fixture.detectChanges();
    const request = http.expectOne('/api/v1/admin/content/77/reject');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ reason: 'Thiếu dẫn chứng cho đáp án.' });
    request.flush(updatedEnvelope(content({ status: 'REJECTED' })));
    fixture.detectChanges();

    expect(root.querySelector('.review-lock')?.textContent).toContain('Đã từ chối');
    expect(root.textContent).toContain('Lý do đã được lưu');
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('reconciles a conflict through #79 and does not repeat an already completed decision', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({ status: 'PENDING_REVIEW' })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.decision-button:not(.decision-button--danger)')?.click();
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.decision-confirm:not(.decision-confirm--danger)')?.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/content/77/approve').flush({
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      message: 'Content is not pending review.',
      data: null,
      meta: {},
      traceId: 'conflict-trace',
    }, { status: 422, statusText: 'Unprocessable Entity' });

    const refreshed = http.expectOne('/api/v1/admin/content/77');
    expect(refreshed.request.method).toBe('GET');
    refreshed.flush(successEnvelope(content({ status: 'APPROVED' })));
    fixture.detectChanges();

    expect(root.querySelector('.review-lock')?.textContent).toContain('Đã phê duyệt');
    expect(root.textContent).toContain('Trạng thái mới xác nhận nội dung đã được phê duyệt.');
    expect(root.querySelector('.decision-button')).toBeNull();
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('locks decisions after an uncertain write until #79 confirms the content is still pending', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({ status: 'PENDING_REVIEW' })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.decision-button:not(.decision-button--danger)')?.click();
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.decision-confirm:not(.decision-confirm--danger)')?.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/content/77/approve').flush({ message: 'unknown' }, {
      status: 500,
      statusText: 'Internal Server Error',
    });

    http.expectOne('/api/v1/admin/content/77').flush(successEnvelope(content({ status: 'PENDING_REVIEW' })));
    fixture.detectChanges();

    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Không xác định được kết quả gửi');
    expect(root.querySelector<HTMLButtonElement>('.decision-button:not(.decision-button--danger)')?.disabled).toBe(false);
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('preserves a signed-int64 route ID and does not display rounded Content IDs', async () => {
    await signIn();
    const largeContentId = '9223372036854775807';
    const unsafeNumber = Number(largeContentId);
    routeParams.next(convertToParamMap({ contentId: largeContentId }));

    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne(`/api/v1/admin/content/${largeContentId}`);
    expect(request.request.method).toBe('GET');
    request.flush(
      successEnvelope(
        content({
          id: unsafeNumber,
          course_id: unsafeNumber,
          parent_id: unsafeNumber,
        }),
      ),
    );
    fixture.detectChanges();

    const fields = [...(fixture.nativeElement as HTMLElement).querySelectorAll('.metadata-item')];
    const valueFor = (label: string) =>
      fields
        .find((field) => field.querySelector('dt')?.textContent?.trim() === label)
        ?.querySelector('dd')
        ?.textContent?.trim();

    expect(valueFor('Mã nội dung')).toBe('Không thể hiển thị chính xác');
    expect(valueFor('Mã khóa học')).toBe('Không thể hiển thị chính xác');
    expect(valueFor('Mã nội dung cha')).toBe('Không thể hiển thị chính xác');
  });

  it('shows the not-found error when #79 returns 404', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/content/77').flush({
      success: false,
      businessCode: 'DESIGN_RESOURCE_NOT_FOUND',
      message: 'Content not found.',
      data: null,
      meta: {},
      traceId: 'test-trace',
    }, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Không tìm thấy dữ liệu được yêu cầu.');
    expect(root.querySelector('pre')).toBeNull();
    expect([...root.querySelectorAll<HTMLButtonElement>('.decision-panel button')].every((button) => button.disabled)).toBe(true);
    http.expectNone((candidate) => candidate.method === 'PATCH');
  });

  it('does not call #79 when the route has no content ID', async () => {
    routeParams.next(convertToParamMap({}));
    const fixture = TestBed.createComponent(AD11Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Thiếu mã tham chiếu trên đường dẫn.');
    http.expectNone((candidate) => candidate.url.startsWith('/api/v1/admin/content/'));
  });

  async function signIn(): Promise<void> {
    const login = firstValueFrom(
      TestBed.inject(AdminSessionService).login('admin@example.test', 'password'),
    );
    http.expectOne('/api/v1/auth/login').flush(successEnvelope({
      full_name: 'Admin User',
      email: 'admin@example.test',
      role: 'ADMIN',
      access_token: 'access-token-1',
      refresh_token: 'refresh-token-1',
      token_type: 'bearer',
      expires_in: 60,
      refresh_expires_in: 3600,
    }));
    await login;
  }
});

function content(overrides: Partial<AdminContent> = {}): AdminContent {
  return {
    id: 77,
    course_id: 19,
    content_type: 'QUIZ',
    title: 'Nội dung bài học',
    payload: { intro: 'Nội dung xem trước' },
    status: 'DRAFT',
    parent_id: null,
    order: 3,
    ...overrides,
  };
}

function lessonPreview() {
  return {
    id: 42,
    course_id: 19,
    title: 'Nội dung bài học',
    content: 'Lesson text',
    video_url: null,
    order: 0,
    status: 'PENDING_REVIEW',
    assets: [],
  };
}

function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'ok',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}

function updatedEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    ...successEnvelope(data),
    businessCode: 'DESIGN_RESOURCE_UPDATED',
  };
}
