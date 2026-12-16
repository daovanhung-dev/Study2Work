import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminCourse } from '../../admin-api.models';
import { AD06ApiService } from '../data-access/ad06-api.service';
import { AD06Page } from './ad06-page';

describe('AD06Page', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AD06Page],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  async function mountPage(): Promise<ComponentFixture<AD06Page>> {
    const fixture = TestBed.createComponent(AD06Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/categories').flush(successEnvelope({ items: [adminCategory(17)] }));
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture;
  }

  it('renders only the source-backed course projection and pagination', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/courses?page=1');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope(coursePage(
      1,
      21,
      course(42, 'Biology Foundations', 'A course description.', 'An Nguyen', 'PUBLISHED'),
    )));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent ?? '';
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Danh sách khóa học');
    expect(text).toContain('Tìm kiếm và lọc khóa học theo từ khóa, trạng thái, giảng viên và danh mục.');
    expect(text).not.toContain('vẫn khóa');
    expect(text).toContain('Biology Foundations');
    expect(text).toContain('A course description.');
    expect(text).toContain('An Nguyen');
    expect(text).not.toContain('250000');
    expect(text.toLowerCase()).not.toContain('học phí');
    expect(text).not.toContain('VND');
    expect(text).toContain('PUBLISHED');
    expect(text).toContain('21');
    expect(text).toContain('1 / 2');
    expect(text).toContain('20');
    const detailLink = root.querySelector<HTMLAnchorElement>('a[href="/admin/courses/42"]');
    expect(detailLink?.getAttribute('aria-label')).toBe('Xem chi tiết Biology Foundations');
    expect(text).not.toContain('Chờ kiểm duyệt');
    expect(text).not.toContain('Số bài học');
  });

  it('keeps an unassigned course visible and labels its missing mentor', async () => {
    await signIn();
    const fixture = await mountPage();
    const unassignedCourse: AdminCourse = {
      ...course(1, 'Draft without mentor', null, 'Unused', 'DRAFT'),
      mentor: null,
    };
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope(coursePage(1, 1, unassignedCourse)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Draft without mentor');
    expect(root.textContent).toContain('Chưa phân công giảng viên');
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it('exposes the pending-review filter and returns the Admin review queue', async () => {
    await signIn();
    const fixture = await mountPage();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const status = root.querySelector<HTMLSelectElement>('#course-status');
    if (!status) throw new Error('AD-06 course status filter is missing.');
    expect(Array.from(status.options).some((option) => option.value === 'PENDING_REVIEW')).toBe(true);
    setFormValue(root, '#course-status', 'PENDING_REVIEW', 'change');
    root.querySelector<HTMLButtonElement>('.filter-apply')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/courses?page=1&status=PENDING_REVIEW');
    request.flush(successEnvelope(coursePage(
      1,
      1,
      course(88, 'Course waiting for review', null, 'An Nguyen', 'PENDING_REVIEW'),
    )));
    fixture.detectChanges();

    expect(root.textContent).toContain('Course waiting for review');
    expect(root.textContent).toContain('PENDING_REVIEW');
  });

  it('opens a clean pending-review queue and links the course to AD-07', async () => {
    await signIn();
    const fixture = await mountPage();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope(coursePage(
      1,
      21,
      course(42, 'Biology Foundations', null, 'An Nguyen', 'PUBLISHED'),
    )));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    setFormValue(root, '#course-search', 'old search');
    setFormValue(root, '#course-status', 'PUBLISHED', 'change');
    setFormValue(root, '#course-mentor', '10');
    root.querySelector<HTMLButtonElement>('.course-review-queue-action')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/courses?page=1&status=PENDING_REVIEW');
    request.flush(successEnvelope(coursePage(
      1,
      1,
      course(8, 'test', null, 'Dao Van Hung', 'PENDING_REVIEW'),
    )));
    fixture.detectChanges();

    expect(root.textContent).toContain('test');
    expect(root.textContent).toContain('PENDING_REVIEW');
    expect(fixture.componentInstance.filters).toEqual({
      q: '',
      status: 'PENDING_REVIEW',
      mentor: '',
      category: '',
    });
    expect(root.querySelector<HTMLAnchorElement>('a[href="/admin/courses/8"]')).not.toBeNull();
  });

  it('loads the next page only within API pagination bounds', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope(coursePage(
      1,
      21,
      course(42, 'Biology Foundations', null, 'An Nguyen', 'PUBLISHED'),
    )));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.pagination-controls button:last-child')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/courses?page=2');
    request.flush(successEnvelope(coursePage(
      2,
      21,
      course(63, 'Cell Biology', null, 'An Nguyen', 'DRAFT'),
    )));
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('2 / 2');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Cell Biology');
  });

  it('announces access errors instead of rendering them as an empty result', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();

    http.expectOne('/api/v1/admin/courses?page=1').flush(
      { success: false, businessCode: 'DESIGN_ACCESS_DENIED' },
      { status: 403, statusText: 'Forbidden' },
    );
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(
      'Tài khoản không được phép xem dữ liệu này.',
    );
    expect(root.textContent).not.toContain('Không tìm thấy khóa học');
  });

  it('applies supported search and filters and resets to the unfiltered first page', async () => {
    await signIn();
    const fixture = await mountPage();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('.filter-grid input:disabled, .filter-grid select:disabled')).toHaveLength(0);
    expect(root.querySelector<HTMLButtonElement>('.catalog-actions button:first-child')?.disabled).toBe(false);
    expect(root.querySelector<HTMLButtonElement>('.catalog-actions .catalog-action--primary')?.disabled).toBe(false);

    setFormValue(root, '#course-search', 'Biology');
    setFormValue(root, '#course-status', 'PUBLISHED', 'change');
    setFormValue(root, '#course-mentor', '8');
    setFormValue(root, '#course-category', '17', 'change');
    root.querySelector<HTMLButtonElement>('.filter-apply')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const filtered = http.expectOne('/api/v1/admin/courses?page=1&q=Biology&status=PUBLISHED&mentor=8&category=17');
    filtered.flush(successEnvelope({
      items: [course(42, 'Biology Foundations', null, 'An Nguyen', 'PUBLISHED')],
      pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();
    expect(root.querySelector('.filter-summary')?.textContent).toContain('Từ khóa: “Biology”');
    expect(root.textContent).toContain('Biology Foundations');

    root.querySelector<HTMLButtonElement>('.catalog-actions button:first-child')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const exportRequest = http.expectOne((request) =>
      request.method === 'POST'
      && request.url === '/api/v1/admin/reports/directory/export'
      && request.params.get('resource') === 'courses'
      && request.params.get('filters') === '{"q":"Biology","status":"PUBLISHED","mentor":8,"category":17}',
    );
    expect(exportRequest.request.body).toBeNull();
    exportRequest.flush(successEnvelope(adminOperation('QUEUED'), 'DESIGN_OPERATION_ACCEPTED'));
    fixture.detectChanges();
    await fixture.whenStable();
    const operationId = '11111111-1111-4111-8111-111111111111';
    http.expectOne(`/api/v1/operations/${operationId}`).flush(successEnvelope(
      adminOperation('RUNNING'),
      'DESIGN_OPERATION_RETRIEVED',
    ));
    fixture.detectChanges();
    expect(root.querySelector('.export-panel')?.textContent).toContain('đang được tạo');
    fixture.componentInstance.checkExportStatus();
    fixture.detectChanges();
    http.expectOne(`/api/v1/operations/${operationId}`).flush(successEnvelope(
      adminOperation('COMPLETED', {
        download_url: 'https://storage.example.test/signed.csv',
        format: 'CSV',
        expires_at: new Date(Date.now() + 300_000).toISOString(),
      }),
      'DESIGN_OPERATION_RETRIEVED',
    ));
    fixture.detectChanges();
    expect(root.querySelector<HTMLAnchorElement>('.export-download')?.href).toBe('https://storage.example.test/signed.csv');

    root.querySelector<HTMLButtonElement>('.filter-actions button:last-child')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();
    expect(root.querySelector('.filter-summary')?.textContent).toContain('Không có bộ lọc tùy chỉnh.');
  });

  it('preserves a signed-int64 mentor query as its original string', async () => {
    await signIn();
    const result = firstValueFrom(TestBed.inject(AD06ApiService).getCourses({
      mentor: '9223372036854775807',
      page: 1,
    }));
    const request = http.expectOne('/api/v1/admin/courses?mentor=9223372036854775807&page=1');
    request.flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    await result;
  });

  it('loads active mentors and creates a DRAFT course before navigating to AD-07', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.catalog-action--primary')!
      .click();
    fixture.detectChanges();
    const mentorRequest = http.expectOne(
      '/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=1',
    );
    expect(mentorRequest.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    mentorRequest.flush(successEnvelope({
      items: [adminMentor(8)],
      pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const page = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;
    setFormValue(root, '#create-course-name', 'Khóa học mới');
    setFormValue(root, '#create-course-description', 'Mô tả mới');
    setFormValue(root, '#create-course-thumbnail', 'https://example.test/new.png');
    setFormValue(root, '#create-course-category', '17', 'change');
    setFormValue(root, '#create-course-mentor', '8', 'change');
    fixture.detectChanges();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.submitCreateCourse();

    const createRequest = http.expectOne('/api/v1/admin/courses');
    expect(createRequest.request.method).toBe('POST');
    expect(createRequest.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    expect(createRequest.request.body).toEqual({
      title: 'Khóa học mới',
      description: 'Mô tả mới',
      thumbnail_url: 'https://example.test/new.png',
      mentor_id: 8,
      category_id: 17,
    });
    createRequest.flush(successEnvelope(
      course(77, 'Khóa học mới', 'Mô tả mới', 'Giảng viên A', 'DRAFT', 17),
      'DESIGN_RESOURCE_CREATED',
    ), { status: 201, statusText: 'Created' });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(navigate).toHaveBeenCalledWith(
      ['/admin/courses', 77],
      { state: { courseCreated: true } },
    );
    expect(page.createPending()).toBe(false);
    expect((fixture.nativeElement as HTMLElement).querySelector('dialog')?.open).toBe(false);
  });

  it('keeps the create form open when API #104 rejects the request', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.catalog-action--primary')!
      .click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=1').flush(successEnvelope({
      items: [adminMentor(8)],
      pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const page = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;
    setFormValue(root, '#create-course-name', 'Khóa học chưa tạo');
    setFormValue(root, '#create-course-mentor', '8', 'change');
    fixture.detectChanges();
    page.submitCreateCourse();
    http.expectOne('/api/v1/admin/courses').flush(
      {
        success: false,
        businessCode: 'DESIGN_VALIDATION_ERROR',
        message: 'invalid',
        data: null,
        meta: { fieldErrors: [{ field: 'title', code: 'STRING_EMPTY' }] },
        traceId: 'test-trace',
      },
      { status: 422, statusText: 'Unprocessable Entity' },
    );
    await fixture.whenStable();
    fixture.detectChanges();

    expect(root.querySelector('dialog')?.open).toBe(true);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Một hoặc nhiều thông tin chưa hợp lệ.');
    expect(page.createForm.title).toBe('Khóa học chưa tạo');
    expect(page.createPending()).toBe(false);
  });

  it('disables course creation when API #68 returns no active mentors', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.catalog-action--primary')!
      .click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector<HTMLButtonElement>('.create-submit')?.disabled).toBe(true);
    expect(root.textContent).toContain('Chưa có giảng viên đang hoạt động');
  });

  it('disables stale Mentor choices and submit after a later Mentor page fails', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.catalog-action--primary')!
      .click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=1').flush(successEnvelope({
      items: [adminMentor(8)],
      pagination: { page: 1, size: 20, total: 21, total_pages: 2 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    setFormValue(root, '#create-course-name', 'Khóa học mới');
    setFormValue(root, '#create-course-mentor', '8', 'change');
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.mentor-more')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=2').flush(
      { success: false, businessCode: 'DESIGN_INTERNAL_ERROR', message: 'failed', data: null, meta: {}, traceId: 'test-trace' },
      { status: 500, statusText: 'Server Error' },
    );
    fixture.detectChanges();

    const page = fixture.componentInstance;
    expect(root.querySelector<HTMLSelectElement>('#create-course-mentor')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('.create-submit')?.disabled).toBe(true);
    page.submitCreateCourse();
    http.expectNone('/api/v1/admin/courses');
  });

  it('does not accept a successful envelope when API #104 does not return HTTP 201', async () => {
    await signIn();
    const fixture = await mountPage();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/courses?page=1').flush(successEnvelope({
      items: [],
      pagination: { page: 1, size: 20, total: 0, total_pages: 0 },
    }));
    fixture.detectChanges();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.catalog-action--primary')!
      .click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/users?role=MENTOR&status=ACTIVE&page=1').flush(successEnvelope({
      items: [adminMentor(8)],
      pagination: { page: 1, size: 20, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    setFormValue(root, '#create-course-name', 'Khóa học mới');
    setFormValue(root, '#create-course-mentor', '8', 'change');
    fixture.detectChanges();
    const page = fixture.componentInstance;
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.submitCreateCourse();
    http.expectOne('/api/v1/admin/courses').flush(successEnvelope(
      course(77, 'Khóa học mới', null, 'Giảng viên A', 'DRAFT'),
      'DESIGN_RESOURCE_CREATED',
    ), { status: 200, statusText: 'OK' });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(page.createError()).toContain('Phản hồi chưa xác nhận');
    expect(root.querySelector('dialog')?.open).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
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

function course(
  id: number,
  title: string,
  description: string | null,
  mentorName: string,
  status: string,
  categoryId: number | null = null,
): AdminCourse {
  return {
    id,
    title,
    description,
    thumbnail_url: null,
    status,
    mentor: { id: 8, full_name: mentorName, avatar_url: null },
    category_id: categoryId,
  };
}

function coursePage(pageNumber: number, total: number, firstCourse?: AdminCourse) {
  const offset = (pageNumber - 1) * 20;
  const itemCount = Math.min(20, Math.max(total - offset, 0));
  return {
    items: Array.from({ length: itemCount }, (_, index) => index === 0 && firstCourse
      ? firstCourse
      : course(
          1000 + offset + index,
          `Course ${offset + index + 1}`,
          null,
          'An Nguyen',
          'DRAFT',
        )),
    pagination: {
      page: pageNumber,
      size: 20,
      total,
      total_pages: total === 0 ? 0 : Math.ceil(total / 20),
    },
  };
}

function adminMentor(id: number) {
  return {
    id,
    full_name: 'Giảng viên A',
    email: 'mentor@example.test',
    role: 'MENTOR',
    avatar_url: null,
    phone: null,
    status: 'ACTIVE',
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
  };
}

function adminCategory(id: number) {
  return {
    id,
    name: 'Biology',
    slug: 'biology',
    description: 'Biology courses',
    locale: 'vi-VN',
    status: 'ACTIVE',
  };
}

function adminOperation(
  status: 'QUEUED' | 'RUNNING' | 'COMPLETED',
  result: Record<string, unknown> | null = null,
) {
  const completedAt = status === 'COMPLETED' ? '2026-12-14T10:00:00Z' : null;
  return {
    id: '11111111-1111-4111-8111-111111111111',
    kind: 'ADMIN_DIRECTORY_EXPORT',
    status,
    owner_id: 1,
    submitted_at: '2026-12-14T09:55:00Z',
    updated_at: '2026-12-14T10:00:00Z',
    completed_at: completedAt,
    result,
  };
}

function setFormValue(
  root: HTMLElement,
  selector: string,
  value: string,
  eventName = 'input',
): void {
  const control = root.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(selector);
  if (!control) throw new Error(`Missing form control: ${selector}`);
  control.value = value;
  control.dispatchEvent(new Event(eventName, { bubbles: true }));
}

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
    traceId: 'test-trace',
  };
}
