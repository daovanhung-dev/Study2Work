import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { MentorSessionService } from '../../../../core/auth/mentor-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { MentorCourse, MentorPage } from '../../shared/models/mentor-api.models';
import { ME02Page } from './me02-page';

describe('ME02Page', () => {
  let http: HttpTestingController;
  let originalCreateObjectURL: PropertyDescriptor | undefined;
  let originalRevokeObjectURL: PropertyDescriptor | undefined;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ME02Page],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'mentor/courses', component: ME02Page }]),
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    restoreUrlMethod('createObjectURL', originalCreateObjectURL);
    restoreUrlMethod('revokeObjectURL', originalRevokeObjectURL);
    originalCreateObjectURL = undefined;
    originalRevokeObjectURL = undefined;
    vi.restoreAllMocks();
  });

  it('loads authenticated API #46 data and renders only supported course fields', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    const root = harness.routeNativeElement!;

    expect(page.loading()).toBe(true);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Đang tải khóa học');
    const request = expectCoursesRequest({ page: '1', size: '20' });
    expect(request.request.headers.get('Authorization')).toBe('Bearer mentor-access-token');
    expect(request.request.body).toBeNull();
    request.flush(successEnvelope(coursePage([course()], 1, 1, 1)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.loading()).toBe(false);
    expect(root.querySelector('h2')?.textContent).toContain('English Basics');
    expect(root.textContent).toContain('Owned course description.');
    expect(root.querySelector('.course-category-label')?.textContent)
      .toContain('Software Engineering');
    expect(root.textContent).toContain('Mentor One');
    expect(root.textContent).toContain('Bản nháp');
    expect(root.textContent).toContain('ID #7');
    expect(root.textContent).toContain('Chưa có ảnh xem trước');
    expect(root.textContent).not.toContain('10.00');
    expect(root.querySelector('input')).toBeNull();
    expect(root.querySelector('a[href="/mentor/courses/7"]')?.textContent).toContain('Mở khóa học');
    expect(root.querySelector('[aria-label="Phân trang khóa học"]')).not.toBeNull();
  });

  it('creates a draft with an optional ordered multipart course image gallery', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([], 1, 0, 0)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    harness.routeNativeElement?.querySelector<HTMLButtonElement>(
      '.me02-page-actions button',
    )?.click();
    harness.fixture.detectChanges();

    const form = harness.routeNativeElement?.querySelector<HTMLFormElement>('.me02-create form');
    if (!form) throw new Error('ME-02 create form is missing.');
    page.newTitle.set('Lập trình cộng đồng');
    page.newDescription.set('Chia sẻ kiến thức cộng đồng.');
    originalCreateObjectURL = Object.getOwnPropertyDescriptor(URL, 'createObjectURL');
    originalRevokeObjectURL = Object.getOwnPropertyDescriptor(URL, 'revokeObjectURL');
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:course-cover'),
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      value: vi.fn(),
    });
    const cover = new File([new Uint8Array([0xff, 0xd8, 0xff, 0x00])], 'cover.jpg', {
      type: 'image/jpeg',
    });
    page.addSelectedImages([cover]);
    harness.fixture.detectChanges();
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const create = http.expectOne('/api/v1/mentor/courses');
    expect(create.request.method).toBe('POST');
    expect(create.request.headers.get('Authorization')).toBe('Bearer mentor-access-token');
    expect(create.request.body).toBeInstanceOf(FormData);
    expect((create.request.body as FormData).get('title')).toBe('Lập trình cộng đồng');
    expect((create.request.body as FormData).get('description')).toBe(
      'Chia sẻ kiến thức cộng đồng.',
    );
    expect(((create.request.body as FormData).getAll('images')[0] as File).name).toBe('cover.jpg');
    create.flush(
      successEnvelope(
        {
          ...course(42),
          title: 'Lập trình cộng đồng',
          description: 'Chia sẻ kiến thức miễn phí.',
        },
        'DESIGN_RESOURCE_CREATED',
      ),
    );
    const refresh = expectCoursesRequest({ page: '1', size: '20' });
    refresh.flush(successEnvelope(coursePage([], 1, 0, 0)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(harness.routeNativeElement?.textContent).toContain('Đã tạo bản nháp');
    const firstLectureLink = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'a[href="/mentor/courses/42/lectures/new"]',
    );
    expect(firstLectureLink?.textContent).toContain('Tạo bài giảng đầu tiên');
    expect(page.selectedImages()).toEqual([]);
    expect(harness.routeNativeElement?.querySelector('input[name="price"]')).toBeNull();
    expect(harness.routeNativeElement?.textContent?.toLowerCase()).not.toContain('học phí');
  });

  it('rejects unsupported and oversized images without adding them to the gallery', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([], 1, 0, 0)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    page.addSelectedImages([new File(['text'], 'notes.txt', { type: 'text/plain' })]);
    expect(page.selectedImages()).toEqual([]);
    expect(page.imageError()).toContain('JPEG, PNG hoặc WebP');

    page.addSelectedImages([
      new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'large.png', { type: 'image/png' }),
    ]);
    expect(page.selectedImages()).toEqual([]);
    expect(page.imageError()).toContain('5 MiB');

    page.addSelectedImages(
      Array.from({ length: 11 }, (_value, index) =>
        new File([new Uint8Array([0xff, 0xd8, 0xff])], `image-${index}.jpg`, {
          type: 'image/jpeg',
        }),
      ),
    );
    expect(page.selectedImages()).toEqual([]);
    expect(page.imageError()).toContain('tối đa 10 ảnh');
  });

  it('resets pagination and sends only the approved status filter to API #46', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([course()], 1, 21, 2)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const select = harness.routeNativeElement?.querySelector<HTMLSelectElement>('#me02-status');
    if (!select) throw new Error('ME-02 status filter is missing.');
    select.value = 'PUBLISHED';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    harness.fixture.detectChanges();

    expect(page.page()).toBe(1);
    expect(page.status()).toBe('PUBLISHED');
    const request = expectCoursesRequest({ page: '1', size: '20', status: 'PUBLISHED' });
    expect(request.request.params.keys().sort()).toEqual(['page', 'size', 'status']);
    request.flush(successEnvelope(coursePage([course(8, 'PUBLISHED')], 1, 1, 1)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(harness.routeNativeElement?.querySelector('.me02-course-status')?.textContent).toContain(
      'Đã xuất bản',
    );
    expect(harness.routeNativeElement?.querySelector('.me02-course-status')?.textContent).not.toContain(
      'Bản nháp',
    );
  });

  it('filters and labels courses waiting for Admin review', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(successEnvelope(coursePage([course()], 1, 1, 1)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const select = harness.routeNativeElement?.querySelector<HTMLSelectElement>('#me02-status');
    if (!select) throw new Error('ME-02 status filter is missing.');
    expect(Array.from(select.options).some((option) => option.value === 'PENDING_REVIEW')).toBe(true);
    select.value = 'PENDING_REVIEW';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    harness.fixture.detectChanges();

    const request = expectCoursesRequest({ page: '1', size: '20', status: 'PENDING_REVIEW' });
    request.flush(successEnvelope(coursePage([course(9, 'PENDING_REVIEW')], 1, 1, 1)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.status()).toBe('PENDING_REVIEW');
    expect(harness.routeNativeElement?.querySelector('.me02-course-status')?.textContent).toContain('Chờ Admin duyệt');
  });

  it('recovers an empty out-of-range page and shows the server-backed empty state', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([course()], 1, 21, 2)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const nextButton = Array.from(
      harness.routeNativeElement?.querySelectorAll<HTMLButtonElement>(
        'nav[aria-label="Phân trang khóa học"] button',
      ) ?? [],
    ).find((button) => button.textContent?.includes('Trang sau'));
    if (!nextButton) throw new Error('ME-02 next-page button is missing.');
    nextButton.click();
    harness.fixture.detectChanges();
    const outOfRange = expectCoursesRequest({ page: '2', size: '20' });
    outOfRange.flush(successEnvelope(coursePage([], 2, 0, 0)));

    const recovered = expectCoursesRequest({ page: '1', size: '20' });
    recovered.flush(successEnvelope(coursePage([], 1, 0, 0)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.page()).toBe(1);
    expect(page.total()).toBe(0);
    expect(harness.routeNativeElement?.textContent).toContain('Bắt đầu với khóa học đầu tiên');
    expect(harness.routeNativeElement?.textContent).toContain('0 khóa học');
    expect(harness.routeNativeElement?.textContent).toContain('theo bộ lọc hiện tại');
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')).toBeNull();
  });

  it('rejects an invalid Course projection and does not render it as loaded data', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    const invalidCourse = { ...course(), id: '7' } as unknown as MentorCourse;
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([invalidCourse], 1, 1, 1)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.error()).toContain('dữ liệu khóa học không hợp lệ');
    expect(harness.routeNativeElement?.querySelector('.me02-course-list')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')).not.toBeNull();
  });

  it('rejects malformed category summaries returned by API #46', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    const invalidCourse = {
      ...course(),
      category: { id: 0, name: 'Software Engineering', slug: 'software-engineering' },
    } as unknown as MentorCourse;
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      successEnvelope(coursePage([invalidCourse], 1, 1, 1)),
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.error()).toContain('dữ liệu khóa học không hợp lệ');
    expect(harness.routeNativeElement?.querySelector('.me02-course-list')).toBeNull();
  });

  it('keeps an HTTP failure separate from loaded data and retries API #46 on request', async () => {
    signInAsMentor();
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mentor/courses', ME02Page);
    expectCoursesRequest({ page: '1', size: '20' }).flush(
      {
        success: false,
        businessCode: 'DESIGN_INTERNAL_ERROR',
        message: 'failed',
        data: null,
        meta: {},
        traceId: 'me02-http-error',
      },
      { status: 500, statusText: 'Server Error' },
    );
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const root = harness.routeNativeElement!;
    expect(page.error()).not.toBeNull();
    expect(root.querySelector('.me02-course-list')).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('failed');
    expect(root.textContent).not.toContain('0 khóa học theo bộ lọc hiện tại');

    root.querySelector<HTMLButtonElement>('[role="alert"] button')?.click();
    harness.fixture.detectChanges();
    const retry = expectCoursesRequest({ page: '1', size: '20' });
    expect(retry.request.headers.get('Authorization')).toBe('Bearer mentor-access-token');
    retry.flush(successEnvelope(coursePage([course()], 1, 1, 1)));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(page.error()).toBeNull();
    expect(root.textContent).toContain('English Basics');
  });

  function expectCoursesRequest(params: Record<string, string>) {
    const request = http.expectOne((candidate) => candidate.url === '/api/v1/mentor/courses');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.keys().sort()).toEqual(Object.keys(params).sort());
    for (const [key, value] of Object.entries(params)) {
      expect(request.request.params.get(key)).toBe(value);
    }
    return request;
  }

  function signInAsMentor(): void {
    TestBed.inject(MentorSessionService).acceptLoginEnvelope(
      successEnvelope({
        full_name: 'Mentor One',
        email: 'mentor@example.test',
        role: 'MENTOR',
        access_token: 'mentor-access-token',
        refresh_token: 'mentor-refresh-token',
        token_type: 'bearer',
        expires_in: 3600,
        refresh_expires_in: 7200,
      }),
    );
  }
});

function successEnvelope<T>(
  data: T,
  businessCode = 'DESIGN_RESOURCE_RETRIEVED',
): ApiEnvelope<T> {
  return {
    success: true,
    businessCode,
    message: 'ok',
    data,
    meta: {},
    traceId: 'me02-test',
  };
}

function coursePage(
  items: MentorCourse[],
  page: number,
  total: number,
  totalPages: number,
): MentorPage<MentorCourse> {
  return { items, pagination: { page, size: 20, total, total_pages: totalPages } };
}

function course(id = 7, status: 'DRAFT' | 'PENDING_REVIEW' | 'REJECTED' | 'PUBLISHED' = 'DRAFT'): MentorCourse {
  return {
    id,
    title: 'English Basics',
    description: 'Owned course description.',
    thumbnail_url: null,
    status,
    category: { id: 3, name: 'Software Engineering', slug: 'software-engineering' },
    mentor: { id: 5, full_name: 'Mentor One', avatar_url: null },
  };
}

function restoreUrlMethod(
  name: 'createObjectURL' | 'revokeObjectURL',
  descriptor: PropertyDescriptor | undefined,
): void {
  if (descriptor) Object.defineProperty(URL, name, descriptor);
  else Reflect.deleteProperty(URL, name);
}
