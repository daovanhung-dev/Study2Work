import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminCourse, AdminPage } from '../../admin-api.models';
import { AD09Page } from './ad09-page';

describe('AD09Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ courseId: '9007199254740993' }));
    await TestBed.configureTestingModule({
      imports: [AD09Page],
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

  it('loads #74 and preserves the raw int64 route ID', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    expect(window.getComputedStyle(fixture.nativeElement).display).toBe('block');
    expect(window.getComputedStyle(fixture.nativeElement.querySelector('main')!).gap).toBe('24px');

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Course title');
    expect(root.textContent).toContain('PUBLISHED');
    expect(root.textContent).toContain('Mentor Example');
    expect(root.textContent).not.toContain('4850000.00');
    expect(root.textContent?.toLowerCase()).not.toContain('học phí');
    expect(root.textContent).not.toContain('VND');
    expect(root.textContent).toContain('Mã khóa học: 9007199254740993');
    expect(root.querySelectorAll('a[href="/admin/courses/9007199254740993"]')).toHaveLength(2);
    expect(root.textContent).toContain('được giữ lại và từ chối thao tác');
    http.expectNone((candidate) => candidate.method !== 'GET');
  });

  it('loads an unassigned course and shows an explicit mentor placeholder', async () => {
    await signIn();
    const fixture = await createLoadedPage(course({ mentor: null }));
    const root = fixture.nativeElement as HTMLElement;

    expect(root.textContent).toContain('Chưa phân công giảng viên');
    expect(root.querySelector('[role="alert"]')).toBeNull();
  });

  it('changes status only after explicit confirmation and renders the server result', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    const status = root.querySelector<HTMLSelectElement>('#course-status')!;
    status.value = 'SUSPENDED';
    status.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(root.querySelector<HTMLButtonElement>('.action-card .action-button--primary')?.disabled).toBe(false);
    root.querySelector<HTMLButtonElement>('.action-card .action-button--primary')!.click();
    fixture.detectChanges();

    expect(root.textContent).toContain('Xác nhận chuyển sang SUSPENDED');
    http.expectNone((request) => request.method === 'PATCH' || request.method === 'DELETE');
    [...root.querySelectorAll<HTMLButtonElement>('.confirmation-panel button')].find((button) => button.textContent?.includes('Xác nhận trạng thái'))!.click();
    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993/status', method: 'PATCH' });
    expect(request.request.body).toEqual({ status: 'SUSPENDED' });
    request.flush(updatedEnvelope(coursePage(course({ status: 'SUSPENDED' }))));
    fixture.detectChanges();

    expect(fixture.componentInstance.currentCourse()?.status).toBe('SUSPENDED');
    expect(root.querySelector('.status-chip')?.textContent).toContain('SUSPENDED');
    expect(root.textContent).toContain('Đã cập nhật trạng thái khóa học thành SUSPENDED.');
  });

  it('soft-deletes only after confirmation and keeps linked data', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.action-button--danger')!.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Xác nhận đánh dấu xóa');
    http.expectNone((request) => request.method === 'DELETE');

    [...root.querySelectorAll<HTMLButtonElement>('.confirmation-panel button')].find((button) => button.textContent?.includes('Xác nhận xóa mềm'))!.click();
    const request = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'DELETE' });
    request.flush({
      success: true,
      businessCode: 'DESIGN_RESOURCE_DELETED',
      message: 'Course deleted.',
      data: { id: 77, status: 'deleted', deleted_at: '2026-12-14T00:00:00Z' },
      meta: {},
      traceId: 'test-delete',
    });
    fixture.detectChanges();

    expect(fixture.componentInstance.currentCourse()?.status).toBe('DELETED');
    expect(fixture.componentInstance.canDelete()).toBe(false);
    expect(root.textContent).toContain('Đã đánh dấu xóa khóa học. Dữ liệu liên kết không bị xóa.');
  });

  it('retains the course and explains dependency blockers from #77', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.action-button--danger')!.click();
    fixture.detectChanges();
    [...root.querySelectorAll<HTMLButtonElement>('.confirmation-panel button')].find((button) => button.textContent?.includes('Xác nhận xóa mềm'))!.click();
    http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'DELETE' }).flush({
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      message: 'Course with enrollments or content cannot be deleted.',
      data: null,
      meta: {},
      traceId: 'test-blocked',
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();

    expect(fixture.componentInstance.currentCourse()?.status).toBe('PUBLISHED');
    expect(fixture.componentInstance.canDelete()).toBe(true);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('đang có học viên đăng ký hoặc nội dung học tập');
  });

  it('locks repeat writes after an uncertain response until #74 reconciliation', async () => {
    await signIn();
    const fixture = await createLoadedPage(course());
    const root = fixture.nativeElement as HTMLElement;
    const status = root.querySelector<HTMLSelectElement>('#course-status')!;
    status.value = 'DRAFT';
    status.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.action-card .action-button--primary')!.click();
    fixture.detectChanges();
    [...root.querySelectorAll<HTMLButtonElement>('.confirmation-panel button')].find((button) => button.textContent?.includes('Xác nhận trạng thái'))!.click();
    http.expectOne({ url: '/api/v1/admin/courses/9007199254740993/status', method: 'PATCH' }).flush(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainMutation()).toBe(true);
    expect(fixture.componentInstance.canDelete()).toBe(false);

    [...root.querySelectorAll<HTMLButtonElement>('button')].find((button) => button.textContent?.includes('Tải lại dữ liệu để đối soát'))!.click();
    const reload = http.expectOne({ url: '/api/v1/admin/courses/9007199254740993', method: 'GET' });
    reload.flush(successEnvelope(coursePage(course({ status: 'DRAFT' }))));
    fixture.detectChanges();
    expect(fixture.componentInstance.uncertainMutation()).toBe(false);
    expect(fixture.componentInstance.currentCourse()?.status).toBe('DRAFT');
  });

  it('does not call APIs for an invalid route ID', async () => {
    routeParams.next(convertToParamMap({ courseId: 'course-77' }));
    const fixture = TestBed.createComponent(AD09Page);
    fixture.detectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Mã khóa học không hợp lệ.');
    http.expectNone((request) => request.url.startsWith('/api/v1/admin/courses/'));
  });

  async function createLoadedPage(item?: AdminCourse) {
    const fixture = TestBed.createComponent(AD09Page);
    fixture.detectChanges();
    await fixture.whenStable();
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

function course(overrides: Partial<AdminCourse> = {}): AdminCourse {
  return {
    id: 77,
    title: 'Course title',
    description: 'Course description',
    thumbnail_url: 'https://media.example.test/course.jpg',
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
