import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminLessonSearchRow, AdminPage } from '../../admin-api.models';
import { AD12ApiService } from '../data-access/ad12-api.service';
import { AD12Page } from './ad12-page';

describe('AD12Page', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AD12Page],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renders the paginated #113 projection and links only safe numeric IDs', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/lessons/search?page=1');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(retrievedEnvelope(page([
      lesson(73, 42, 'Cell Structure', 2, 'ACTIVE', 'TEXT'),
      lesson(Number.MAX_SAFE_INTEGER + 1, 42, 'Large ID lesson', null, 'DRAFT', 'VIDEO'),
    ], 1, 2, 21)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent ?? '';
    const headers = root.querySelector('thead')?.textContent ?? '';
    expect(text).toContain('Cell Structure');
    expect(text).toContain('VIDEO');
    expect(text).toContain('ACTIVE');
    expect(text).toContain('21 bài học phù hợp');
    expect(text).toContain('Trang 1 / 2');
    expect(headers).toContain('Loại');
    expect(headers).toContain('Thứ tự');
    expect(text).not.toContain('Secret lesson body');
    expect(text).not.toContain('private-video.example.test');
    expect(root.querySelector('a[href="/admin/lessons/73"]')).not.toBeNull();
    expect(root.querySelector('a[href^="/admin/lessons/9007199254740992"]')).toBeNull();
    expect(root.querySelectorAll('.lesson-id')[1]?.textContent).toContain('Không thể hiển thị chính xác');
    expect(root.querySelector<HTMLInputElement>('#lesson-search')?.disabled).toBe(false);
    expect(root.querySelector<HTMLSelectElement>('#lesson-type')?.disabled).toBe(false);
    expect(root.querySelector<HTMLButtonElement>('.pagination-controls button:last-child')?.disabled).toBe(false);
  });

  it('serializes all supported filters and preserves signed-int64 course IDs', async () => {
    await signIn();
    const result = firstValueFrom(TestBed.inject(AD12ApiService).getLessons({
      course_id: '9223372036854775807',
      status: 'ACTIVE',
      type: 'VIDEO',
      q: 'cell wall',
      page: 2,
    }));
    const request = http.expectOne(
      '/api/v1/admin/lessons/search?course_id=9223372036854775807&status=ACTIVE&type=VIDEO&q=cell%20wall&page=2',
    );
    request.flush(retrievedEnvelope(page([], 2, 0, 0)));
    await result;
  });

  it('applies filters as one query and resets pagination to page one', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 0, 0)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    setValue(root, '#lesson-search', 'cell');
    setValue(root, '#lesson-course', '42');
    setValue(root, '#lesson-type', 'VIDEO', 'change');
    setValue(root, '#lesson-status', 'ACTIVE');
    root.querySelector<HTMLFormElement>('.filter-grid')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const request = http.expectOne(
      '/api/v1/admin/lessons/search?course_id=42&q=cell&type=VIDEO&status=ACTIVE&page=1',
    );
    request.flush(retrievedEnvelope(page([
      lesson(74, 42, 'Cell Membrane', 3, 'ACTIVE', 'VIDEO'),
    ], 1, 1, 1)));
    fixture.detectChanges();
    expect((root.querySelector('tbody')?.textContent ?? '')).toContain('Cell Membrane');
  });

  it('moves through server-provided pages and disables navigation at the boundary', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    const pageComponent = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 2, 21)));
    fixture.detectChanges();

    pageComponent.goToNextPage();
    fixture.detectChanges();
    await fixture.whenStable();
    const secondPage = http.expectOne('/api/v1/admin/lessons/search?page=2');
    secondPage.flush(retrievedEnvelope(page([], 2, 2, 21)));
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Trang 2 / 2');
    expect((fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.pagination-controls button:last-child')?.disabled).toBe(true);
    pageComponent.goToPreviousPage();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 1, 21)));
  });

  it('creates a DRAFT lesson, preserves the API response and filters it into view', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 0, 0)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.add-lesson-button')?.click();
    fixture.detectChanges();
    setValue(root, '#new-course-id', '42');
    setValue(root, '#new-lesson-title', 'Cell division');
    setValue(root, '#new-lesson-content', 'Mitosis overview');
    root.querySelector<HTMLFormElement>('.create-lesson-form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const create = http.expectOne('/api/v1/admin/courses/42/lessons');
    expect(create.request.method).toBe('POST');
    expect(create.request.body).toEqual({ title: 'Cell division', content: 'Mitosis overview', video_url: null });
    create.flush(createdEnvelope(lesson(101, 42, 'Cell division', 7, 'DRAFT', 'TEXT', 'Mitosis overview')));
    fixture.detectChanges();
    await fixture.whenStable();

    const refreshed = http.expectOne('/api/v1/admin/lessons/search?course_id=42&q=Cell%20division&status=DRAFT&type=TEXT&page=1');
    refreshed.flush(retrievedEnvelope(page([
      lesson(101, 42, 'Cell division', 7, 'DRAFT', 'TEXT'),
    ], 1, 1, 1)));
    fixture.detectChanges();

    expect((root.textContent ?? '')).toContain('Đã tạo bài học ở trạng thái DRAFT.');
    expect((root.querySelector('tbody')?.textContent ?? '')).toContain('Cell division');
    expect(root.querySelector('.create-lesson-form')).toBeNull();
  });

  it('blocks invalid client input without sending a create request', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 0, 0)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.add-lesson-button')?.click();
    fixture.detectChanges();
    setValue(root, '#new-course-id', '0');
    setValue(root, '#new-lesson-title', 'Invalid course');
    root.querySelector<HTMLFormElement>('.create-lesson-form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect((root.textContent ?? '')).toContain('Kiểm tra mã khóa học');
    http.expectNone('/api/v1/admin/courses/0/lessons');
  });

  it('keeps an uncertain create locked when reconciliation finds the new draft', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD12Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/search?page=1').flush(retrievedEnvelope(page([], 1, 0, 0)));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.add-lesson-button')?.click();
    fixture.detectChanges();
    setValue(root, '#new-course-id', '42');
    setValue(root, '#new-lesson-title', 'Cell division');
    setValue(root, '#new-lesson-content', 'Mitosis overview');
    root.querySelector<HTMLFormElement>('.create-lesson-form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/courses/42/lessons').error(new ProgressEvent('error'));
    fixture.detectChanges();

    root.querySelector<HTMLButtonElement>('.create-lesson-actions button[type="button"]')?.click();
    fixture.detectChanges();
    const reconcile = http.expectOne('/api/v1/admin/lessons/search?course_id=42&status=DRAFT&q=Cell%20division&page=1');
    reconcile.flush(retrievedEnvelope(page([
      lesson(102, 42, 'Cell division', 8, 'DRAFT', 'TEXT', 'Mitosis overview'),
    ], 1, 1, 1)));
    fixture.detectChanges();
    await fixture.whenStable();

    http.expectOne('/api/v1/admin/lessons/search?course_id=42&status=DRAFT&q=Cell%20division&type=TEXT&page=1')
      .flush(retrievedEnvelope(page([
        lesson(102, 42, 'Cell division', 8, 'DRAFT', 'TEXT', 'Mitosis overview'),
      ], 1, 1, 1)));
    fixture.detectChanges();

    expect((root.textContent ?? '')).toContain('Đã tìm thấy bài học trùng nội dung');
    expect(root.querySelector<HTMLButtonElement>('.create-lesson-actions button[type="submit"]')?.disabled).toBe(true);
  });

  async function signIn(): Promise<void> {
    const login = firstValueFrom(
      TestBed.inject(AdminSessionService).login('admin@example.test', 'password'),
    );
    http.expectOne('/api/v1/auth/login').flush(retrievedEnvelope({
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

function setValue(root: HTMLElement, selector: string, value: string, eventName = 'input'): void {
  const element = root.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(selector);
  if (!element) throw new Error(`Missing test control ${selector}`);
  element.value = value;
  element.dispatchEvent(new Event(eventName, { bubbles: true }));
}

function lesson(
  id: number,
  courseId: number,
  title: string,
  order: number | null,
  status: string,
  type: 'TEXT' | 'VIDEO',
  content: string | null = null,
): AdminLessonSearchRow {
  return {
    id,
    course_id: courseId,
    title,
    content,
    video_url: type === 'VIDEO' ? 'https://video.example.test/lesson.mp4' : null,
    order,
    status,
    type,
  };
}

function page(
  items: readonly AdminLessonSearchRow[],
  currentPage: number,
  totalPages: number,
  total: number,
): AdminPage<AdminLessonSearchRow> {
  return {
    items,
    pagination: { page: currentPage, size: 20, total, total_pages: totalPages },
  };
}

function retrievedEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'ok',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}

function createdEnvelope(data: AdminLessonSearchRow): ApiEnvelope<AdminLessonSearchRow> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_CREATED',
    message: 'created',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}
