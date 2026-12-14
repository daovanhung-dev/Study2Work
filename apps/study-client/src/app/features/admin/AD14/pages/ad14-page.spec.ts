import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminLesson, AdminLessonDeleteResult } from '../../admin-api.models';
import { AD14Page } from './ad14-page';

describe('AD14Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ lessonId: '501' }));
    await TestBed.configureTestingModule({
      imports: [AD14Page],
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

  it('loads the exact #83 lesson projection and enables supported fields for a safe ID', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/lessons/501');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(retrievedEnvelope(lesson()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Thuộc tính bài giảng');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.value).toBe('Lesson title');
    expect(root.querySelector<HTMLTextAreaElement>('#lesson-content')?.value).toBe('Plain text content');
    expect(root.querySelector<HTMLInputElement>('#lesson-order')?.value).toBe('3');
    expect(root.querySelector<HTMLInputElement>('#lesson-course')?.value).toBe('77');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.disabled).toBe(false);
    expect(root.querySelector<HTMLSelectElement>('select#lesson-status-target')?.disabled).toBe(false);
    expect(root.textContent).toContain('API #84 thay thế tiêu đề');
  });

  it('sends the full #84 metadata replacement and applies the returned lesson', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    setValue(root, '#lesson-title', 'Updated lesson title');
    setValue(root, '#lesson-content', 'Updated content');
    root.querySelector<HTMLFormElement>('.lesson-fields')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const request = http.expectOne('/api/v1/admin/lessons/501');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      title: 'Updated lesson title',
      content: 'Updated content',
      video_url: 'https://media.example.test/lesson.mp4',
      order: 3,
    });
    request.flush(updatedEnvelope(lesson({ title: 'Updated lesson title', content: 'Updated content' })));
    fixture.detectChanges();

    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.value).toBe('Updated lesson title');
    expect(root.textContent).toContain('Đã lưu thông tin bài học.');
    expect(root.querySelector<HTMLButtonElement>('.form-actions button[type="submit"]')?.disabled).toBe(true);
  });

  it('retains the edit draft and reports a validation response from #84', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    setValue(root, '#lesson-title', 'Updated lesson title');
    root.querySelector<HTMLFormElement>('.lesson-fields')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const request = http.expectOne('/api/v1/admin/lessons/501');
    expect(request.request.method).toBe('PUT');
    request.flush({ success: false, businessCode: 'DESIGN_VALIDATION_ERROR', message: 'Invalid', data: null, meta: {}, traceId: 'test-trace' }, {
      status: 422,
      statusText: 'Unprocessable Entity',
    });
    fixture.detectChanges();

    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.value).toBe('Updated lesson title');
    expect(root.textContent).toContain('Bản chỉnh sửa vẫn được giữ');
    expect(root.querySelector<HTMLButtonElement>('.form-actions button[type="submit"]')?.disabled).toBe(false);
  });

  it('locks writes after an uncertain #84 result and confirms it with #83', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    setValue(root, '#lesson-title', 'Recovered lesson title');
    root.querySelector<HTMLFormElement>('.lesson-fields')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/lessons/501').error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(root.textContent).toContain('Chưa xác định được thay đổi đã được lưu');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.disabled).toBe(true);
    root.querySelector<HTMLButtonElement>('.source-policy-note button')?.click();
    fixture.detectChanges();
    const reconcile = http.expectOne('/api/v1/admin/lessons/501');
    expect(reconcile.request.method).toBe('GET');
    reconcile.flush(retrievedEnvelope(lesson({ title: 'Recovered lesson title' })));
    fixture.detectChanges();

    expect(root.textContent).toContain('Đã xác nhận thông tin bài học đã được lưu.');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.disabled).toBe(false);
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.value).toBe('Recovered lesson title');
  });

  it('requires confirmation before PATCH #85 and renders the audited status result', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    setValue(root, '#lesson-status-target', 'SUSPENDED', 'change');
    fixture.detectChanges();
    expect(root.textContent).toContain('Máy chủ sẽ ghi lại trạng thái trước/sau');
    http.expectNone((request) => request.method === 'PATCH');

    root.querySelector<HTMLButtonElement>('.confirmation-panel button.button--primary')?.click();
    fixture.detectChanges();
    const request = http.expectOne('/api/v1/admin/lessons/501/status');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ status: 'SUSPENDED' });
    request.flush(updatedEnvelope(lesson({ status: 'SUSPENDED' })));
    fixture.detectChanges();

    expect(root.querySelector('.status-value')?.textContent).toContain('SUSPENDED');
    expect(root.textContent).toContain('Đã chuyển trạng thái bài học sang SUSPENDED.');
  });

  it('requires confirmation before soft-delete #86 and renders the tombstone result', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.action-card--danger > button')?.click();
    fixture.detectChanges();
    expect(root.textContent).toContain('Study Server sẽ kiểm tra các quan hệ');
    http.expectNone((request) => request.method === 'DELETE');

    root.querySelector<HTMLButtonElement>('.confirmation-panel--danger .button--action')?.click();
    fixture.detectChanges();
    const request = http.expectOne('/api/v1/admin/lessons/501');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toBeNull();
    request.flush(deletedEnvelope({ id: 501, status: 'deleted', deleted_at: '2026-10-26T10:30:00' }));
    fixture.detectChanges();

    expect(root.textContent).toContain('Bài học đã được xóa mềm');
    expect(root.textContent).toContain('Đã xóa mềm bài học lúc');
  });

  it('keeps the lesson on a dependency conflict returned by #86', async () => {
    await signIn();
    const fixture = await loadFixture();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.action-card--danger > button')?.click();
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.confirmation-panel--danger .button--action')?.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/lessons/501').flush({
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      message: 'Lesson with progress or linked resources cannot be deleted.',
      data: null,
      meta: {},
      traceId: 'test-trace',
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();

    expect(root.textContent).toContain('Không thể xóa bài học đang có tiến độ học');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')).not.toBeNull();
    expect(root.querySelector<HTMLButtonElement>('.action-card--danger > button')).not.toBeNull();
  });

  it('keeps unsafe int64 IDs read-only because JSON numeric IDs cannot be compared exactly', async () => {
    await signIn();
    routeParams.next(convertToParamMap({ lessonId: '9007199254740993' }));
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/9007199254740993')
      .flush(retrievedEnvelope(lesson({ id: Number.MAX_SAFE_INTEGER + 1 })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('mã bài học vượt độ chính xác an toàn');
    expect(root.querySelector<HTMLInputElement>('#lesson-title')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('.action-card--danger > button')?.disabled).toBe(true);
    http.expectNone((request) => request.method === 'PUT' || request.method === 'PATCH' || request.method === 'DELETE');
  });

  it('rejects malformed route IDs locally without calling #83', async () => {
    await signIn();
    routeParams.next(convertToParamMap({ lessonId: 'not-a-number' }));
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Mã bài học không hợp lệ.');
    http.expectNone('/api/v1/admin/lessons/not-a-number');
  });

  it('shows a safe not-found state and return path', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/501').flush({}, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không tìm thấy dữ liệu được yêu cầu.');
    expect(root.querySelector('a[href="/admin/lessons"]')).not.toBeNull();
    expect(root.querySelector('#lesson-title')).toBeNull();
  });

  async function loadFixture() {
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/501').flush(retrievedEnvelope(lesson()));
    fixture.detectChanges();
    return fixture;
  }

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
  if (!element) throw new Error('Missing test control ' + selector);
  element.value = value;
  element.dispatchEvent(new Event(eventName, { bubbles: true }));
}

function lesson(overrides: Partial<AdminLesson> = {}): AdminLesson {
  return {
    id: 501,
    course_id: 77,
    title: 'Lesson title',
    content: 'Plain text content',
    video_url: 'https://media.example.test/lesson.mp4',
    order: 3,
    status: 'PUBLISHED',
    ...overrides,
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

function updatedEnvelope(data: AdminLesson): ApiEnvelope<AdminLesson> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_UPDATED',
    message: 'updated',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}

function deletedEnvelope(data: AdminLessonDeleteResult): ApiEnvelope<AdminLessonDeleteResult> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_DELETED',
    message: 'deleted',
    data,
    meta: {},
    traceId: 'test-trace',
  };
}
