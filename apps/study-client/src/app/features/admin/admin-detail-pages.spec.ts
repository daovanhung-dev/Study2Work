import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { firstValueFrom, of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../core/http/api-envelope';
import { AD07Page } from './AD07/pages/ad07-page';
import { AD13Page } from './AD13/pages/ad13-page';

describe('Admin detail pages', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    const routeParams = convertToParamMap({ courseId: '42', lessonId: '73' });
    await TestBed.configureTestingModule({
      imports: [AD07Page, AD13Page],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(routeParams), snapshot: { paramMap: routeParams } },
        },
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renders the API #119 course review fields without exposing historical tuition', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD07Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/courses/42/review');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({
      items: [{
        id: 42,
        category_id: null,
        title: 'Biology Foundations',
        description: 'A source-backed course description.',
        thumbnail_url: 'https://media.example.test/biology.png',
        status: 'PUBLISHED',
        mentor: { id: 8, full_name: 'An Nguyen', avatar_url: null },
        review_reason: null,
        images: [],
        lessons: [],
      }],
      pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent ?? '';
    expect(text).toContain('ID khóa học42');
    expect(text).not.toContain('Mã khóa học');
    expect(text).toContain('Biology Foundations');
    expect(text).toContain('A source-backed course description.');
    expect(text).toContain('An Nguyen');
    expect(text).not.toContain('250000');
    expect(text.toLowerCase()).not.toContain('học phí');
    expect(text).not.toContain('VND');
    expect(text).toContain('PUBLISHED');
    expect(text).toContain('https://media.example.test/biology.png');
    expect(text).toContain('Khóa học chưa có bài giảng');
    expect(text).not.toContain('ISO-29990');
    expect(root.querySelector('a[href="/admin/courses/42/edit"]')?.textContent).toContain('Chỉnh sửa thông tin khóa học');
    expect(root.querySelector('a[href="/admin/courses/42/actions"]')?.textContent).toContain('Quản lý trạng thái và xóa');
    expect(root.querySelector('a[href="/admin/lessons"]')).toBeNull();
    expect(text).not.toContain('Mở danh sách bài học');
    expect(text).toContain('Chỉ số khóa học chưa khả dụng');
    expect(text).not.toContain('API hiện chưa hỗ trợ các thao tác này.');
  });

  it('does not offer course actions when API #74 returns another course ID', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD07Page);
    fixture.detectChanges();
    await fixture.whenStable();

    http.expectOne('/api/v1/admin/courses/42/review').flush(successEnvelope({
      items: [{
        id: 43,
        category_id: null,
        title: 'Different course',
        description: null,
        thumbnail_url: null,
        status: 'DRAFT',
        mentor: { id: 8, full_name: 'An Nguyen', avatar_url: null },
        review_reason: null,
        images: [],
        lessons: [],
      }],
      pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('không khớp với đường dẫn');
    expect(root.querySelector('a[href="/admin/courses/42/edit"]')).toBeNull();
    expect(root.querySelector('a[href="/admin/courses/42/actions"]')).toBeNull();
  });

  it('renders an unassigned course mentor explicitly on AD-07', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD07Page);
    fixture.detectChanges();
    await fixture.whenStable();

    http.expectOne('/api/v1/admin/courses/42/review').flush(successEnvelope({
      items: [{
        id: 42,
        category_id: null,
        title: 'Draft without mentor',
        description: null,
        thumbnail_url: null,
        status: 'DRAFT',
        mentor: null,
        review_reason: null,
        images: [],
        lessons: [],
      }],
      pagination: { page: 1, size: 1, total: 1, total_pages: 1 },
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Draft without mentor');
    expect(root.textContent).toContain('Chưa phân công giảng viên');
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelector('a[href="/admin/courses/42/edit"]')).not.toBeNull();
  });

  it('renders API #83 lesson fields as text and does not fabricate resource counts or embed media', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD13Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/lessons/73');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope({
      id: 73,
      course_id: 42,
      title: 'Cell Structure',
      content: '<script>alert(1)</script>Read the lesson notes.',
      video_url: 'https://media.example.test/cell.mp4',
      order: 2,
      status: 'ACTIVE',
    }));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent ?? '';
    expect(text).toContain('ID khóa học42');
    expect(text).not.toContain('Mã khóa học');
    expect(text).toContain('Cell Structure');
    expect(text).toContain('<script>alert(1)</script>Read the lesson notes.');
    expect(text).toContain('https://media.example.test/cell.mp4');
    expect(text).toContain('Tài nguyên liên kết chưa khả dụng');
    expect(text).not.toContain('0 mục');
    expect(text).not.toContain('0 tệp tin');
    expect(root.querySelector('script')).toBeNull();
    expect(root.querySelector('iframe')).toBeNull();
    expect(root.querySelector<HTMLButtonElement>('.locked-action')?.disabled).toBe(true);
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
