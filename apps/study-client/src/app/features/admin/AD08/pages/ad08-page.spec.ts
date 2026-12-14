import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminCourse, AdminPage } from '../../admin-api.models';
import { AD08Page } from './ad08-page';

describe('AD08Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ courseId: '9007199254740993' }));
    await TestBed.configureTestingModule({
      imports: [AD08Page],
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

  it('loads the raw route ID, course projection and active categories', async () => {
    await signIn();
    const fixture = await createLoadedPage(course({ id: 9007199254740992 }));

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Mã khóa học: 9007199254740993');
    expect(root.querySelector<HTMLInputElement>('#course-id')?.value).toBe('9007199254740993');
    expect(root.querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe('Course title');
    expect(root.querySelector<HTMLTextAreaElement>('textarea[name="description"]')?.value).toBe('Course description');
    expect(root.querySelector<HTMLInputElement>('input[name="price"]')?.value).toBe('4850000.00');
    expect(root.querySelector<HTMLSelectElement>('select[name="category_id"]')?.value).toBe('');
    expect(root.textContent).toContain('Mentor Example');
    expect(root.textContent).toContain('PUBLISHED');
    expect(root.textContent).toContain('https://media.example.test/course.jpg');
    expect(root.textContent).toContain('API #75');
    expect(root.querySelector<HTMLInputElement>('#course-mentor')?.readOnly).toBe(true);
    expect(root.querySelector('input[type="file"]')).toBeNull();
    expect(fixture.componentInstance.canSave()).toBe(false);
  });

  it('loads an unassigned course and keeps the read-only mentor field safe', async () => {
    await signIn();
    const fixture = await createLoadedPage(course({ mentor: null }));
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector<HTMLInputElement>('#course-mentor')?.value).toBe('Chưa phân công giảng viên');
    expect(root.textContent).toContain('Chưa phân công giảng viên');
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it('sends supported edits through #75 and renders the returned saved values', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    input(root, 'input[name="title"]', '  Updated title  ');
    input(root, 'textarea[name="description"]', 'Updated description');
    input(root, 'input[name="price"]', '4850000.75');
    submit(root);

    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' });
    expect(request.request.body).toEqual({
      title: 'Updated title',
      description: 'Updated description',
      thumbnail_url: 'https://media.example.test/course.jpg',
      price: '4850000.75',
    });
    request.flush(updatedEnvelope(coursePage(course({ title: 'Updated title', description: 'Updated description', price: '4850000.75' }))));
    fixture.detectChanges();

    expect(fixture.componentInstance.saving()).toBe(false);
    expect(fixture.componentInstance.isDirty()).toBe(false);
    expect(root.querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe('Updated title');
    expect(root.textContent).toContain('Đã lưu thay đổi khóa học.');
    expect(root.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(true);
  });

  it('sends an active category ID when the category changes', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    const category = root.querySelector<HTMLSelectElement>('select[name="category_id"]')!;
    category.value = '3';
    category.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    input(root, 'input[name="title"]', 'Category assigned');
    submit(root);

    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' });
    expect(request.request.body.category_id).toBe(3);
    request.flush(updatedEnvelope(coursePage(course({ title: 'Category assigned', category_id: 3 }))));
    fixture.detectChanges();

    expect(fixture.componentInstance.uncertainSave()).toBe(false);
    expect(root.querySelector<HTMLSelectElement>('select[name="category_id"]')?.value).toBe('3');
  });

  it('sends null when an existing category is deliberately cleared', async () => {
    await signIn();
    const fixture = await createLoadedPage(course({ category_id: 2 }));
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Danh mục hiện tại #2');
    const category = root.querySelector<HTMLSelectElement>('select[name="category_id"]')!;
    category.value = '';
    category.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    input(root, 'input[name="title"]', 'Category cleared');
    submit(root);

    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' });
    expect(request.request.body.category_id).toBeNull();
    request.flush(updatedEnvelope(coursePage(course({ title: 'Category cleared', category_id: null }))));
    fixture.detectChanges();
    expect(root.textContent).toContain('Đã lưu thay đổi khóa học.');
  });

  it('retains the draft when the server rejects the update', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    input(root, 'input[name="title"]', 'Rejected title');
    submit(root);
    http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' }).flush({
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      message: 'Dữ liệu đầu vào không hợp lệ.',
      data: null,
      meta: {},
      traceId: 'trace-validation',
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();

    expect(root.querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe('Rejected title');
    expect(fixture.componentInstance.saving()).toBe(false);
    expect(fixture.componentInstance.uncertainSave()).toBe(false);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Study Server từ chối');
    expect(fixture.componentInstance.canSave()).toBe(true);
  });

  it('requires a reload after an uncertain server failure before another save', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    input(root, 'input[name="title"]', 'Maybe saved');
    submit(root);
    http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' }).flush(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });
    fixture.detectChanges();

    expect(fixture.componentInstance.uncertainSave()).toBe(true);
    expect(fixture.componentInstance.canSave()).toBe(false);
    expect(root.textContent).toContain('Tải lại dữ liệu để đối soát');
    root.querySelector<HTMLButtonElement>('.reconcile-button')!.click();
    const reload = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'GET' });
    reload.flush(successEnvelope(coursePage(course())));
    fixture.detectChanges();

    expect(fixture.componentInstance.uncertainSave()).toBe(false);
    expect(root.querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe('Course title');
    expect(root.textContent).toContain('Dữ liệu đã được tải lại từ máy chủ.');
  });

  it('allows edits to other fields when category options fail to load', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD08Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/categories').flush(null, { status: 500, statusText: 'Internal Server Error' });
    http.expectOne('/api/v1/admin/courses/9007199254740993').flush(successEnvelope(coursePage(course())));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Bạn vẫn có thể sửa các trường khác.');
    input(root, 'input[name="title"]', 'Saved without category lookup');
    submit(root);
    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'PUT' });
    expect(Object.hasOwn(request.request.body, 'category_id')).toBe(false);
    request.flush(updatedEnvelope(coursePage(course({ title: 'Saved without category lookup' }))));
    fixture.detectChanges();
    expect(root.textContent).toContain('Đã lưu thay đổi khóa học.');
  });

  it('shows an empty-page state when #74 has no course item', async () => {
    await signIn();
    const fixture = await createLoadedPage(undefined);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không tìm thấy khóa học theo mã đã chọn.');
    expect(root.querySelector('input[name="title"]')).toBeNull();
    expect(root.querySelector('a[href="/admin/courses"]')).not.toBeNull();
  });

  it('does not call Admin APIs for a malformed route ID', () => {
    routeParams.next(convertToParamMap({ courseId: '12x' }));
    const fixture = TestBed.createComponent(AD08Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Mã khóa học không hợp lệ.');
    expect(root.querySelector('input[name="title"]')).toBeNull();
    http.expectNone(() => true);
  });

  async function createLoadedPage(item?: AdminCourse): Promise<ComponentFixture<AD08Page>> {
    const fixture = TestBed.createComponent(AD08Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/categories').flush(successEnvelope({ items: [
      { id: 3, name: 'Web Development', slug: 'web-development', status: 'ACTIVE' },
    ] }));
    http.expectOne('/api/v1/admin/courses/9007199254740993').flush(successEnvelope(coursePage(item)));
    fixture.detectChanges();
    return fixture;
  }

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

function input(root: HTMLElement, selector: string, value: string): void {
  const control = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
  control.value = value;
  control.dispatchEvent(new Event('input'));
}

function submit(root: HTMLElement): void {
  root.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

function course(overrides: Partial<AdminCourse> = {}): AdminCourse {
  return {
    id: 77,
    title: 'Course title',
    description: 'Course description',
    thumbnail_url: 'https://media.example.test/course.jpg',
    price: '4850000.00',
    status: 'PUBLISHED',
    mentor: { id: 91, full_name: 'Mentor Example', avatar_url: null },
    category_id: null,
    ...overrides,
  };
}

function coursePage(item?: AdminCourse): AdminPage<AdminCourse> {
  return {
    items: item ? [item] : [],
    pagination: { page: 1, size: 1, total: item ? 1 : 0, total_pages: item ? 1 : 0 },
  };
}

function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return envelope(data, 'DESIGN_RESOURCE_RETRIEVED');
}

function updatedEnvelope<T>(data: T): ApiEnvelope<T> {
  return envelope(data, 'DESIGN_RESOURCE_UPDATED');
}

function envelope<T>(data: T, businessCode: string): ApiEnvelope<T> {
  return {
    success: true,
    businessCode,
    message: 'ok',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}
