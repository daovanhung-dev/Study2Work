import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminLesson } from '../../admin-api.models';
import { AD14Page } from './ad14-page';

describe('AD14Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ lessonId: '9007199254740993' }));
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

  it('shows loading while #83 resolves the requested Lesson', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Đang tải bài học');

    http.expectOne('/api/v1/admin/lessons/9007199254740993').flush(successEnvelope(lesson()));
    fixture.detectChanges();
    expect(root.textContent).toContain('Thuộc tính bài giảng');
  });

  it('rejects a malformed route ID locally without calling #83', async () => {
    await signIn();
    routeParams.next(convertToParamMap({ lessonId: 'not-a-number' }));
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Mã bài học phải là số nguyên signed 64-bit.');
    http.expectNone('/api/v1/admin/lessons/not-a-number');
  });

  it('loads the exact #83 Lesson projection using the raw int64 route ID', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/lessons/9007199254740993');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope(lesson({ id: 9007199254740992 })));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Lesson ID: 9007199254740993');
    expect(root.querySelector<HTMLInputElement>('input[name="title"]')?.value).toBe('Lesson title');
    expect(root.querySelector<HTMLTextAreaElement>('textarea[name="content"]')?.value).toBe('Plain text content');
    expect(root.querySelector<HTMLInputElement>('input[name="order"]')?.value).toBe('3');
    expect(root.querySelector<HTMLInputElement>('#lesson-course')?.value).toBe('77');
    expect(root.textContent).toContain('PUBLISHED');
    expect(root.querySelectorAll<HTMLInputElement>('input, textarea')).toHaveLength(5);
    expect([...root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')]
      .every((control) => control.disabled)).toBe(true);
    expect(root.querySelector<HTMLInputElement>('#lesson-content-type')?.value).toBe('Chưa được cung cấp');
    expect(root.textContent).not.toContain('https://media.example.test/lesson.mp4');
    expect(root.querySelector('video, iframe')).toBeNull();
  });

  it('keeps all unsupported mutation controls disabled and sends no writes', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/9007199254740993').flush(successEnvelope(lesson()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect([...root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')]
      .every((control) => control.disabled)).toBe(true);
    expect([...root.querySelectorAll<HTMLButtonElement>('button')].every((button) => button.disabled)).toBe(true);
    expect(root.textContent).toContain('chế độ chỉ đọc');
    http.expectNone((request) => request.method !== 'GET');
  });

  it('keeps status and delete actions disabled with the exact source gaps visible', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/9007199254740993').flush(successEnvelope(lesson()));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('API hiện tại chưa hỗ trợ cập nhật trạng thái phát hành');
    expect(root.textContent).toContain('API #83 không trả dependency');
    expect(root.textContent).not.toContain('Mockup có ARCHIVED');
    expect(root.textContent).not.toContain('source local dùng SUSPENDED');
    expect(root.querySelectorAll<HTMLButtonElement>('button:disabled')).toHaveLength(4);
    http.expectNone((request) => request.method === 'PATCH' || request.method === 'PUT' || request.method === 'DELETE');
  });

  it('shows the #83 not-found state and safe return to AD-12', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD14Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/lessons/9007199254740993').flush({}, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không tìm thấy dữ liệu được yêu cầu.');
    expect(root.querySelector('a[href="/admin/lessons"]')).not.toBeNull();
    expect(root.querySelector('input[name="title"]')).toBeNull();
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

function lesson(overrides: Partial<AdminLesson> = {}): AdminLesson {
  return {
    id: 5,
    course_id: 77,
    title: 'Lesson title',
    content: 'Plain text content',
    video_url: 'https://media.example.test/lesson.mp4',
    order: 3,
    status: 'PUBLISHED',
    ...overrides,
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
