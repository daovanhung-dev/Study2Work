import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, type ParamMap } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminNotification } from '../../admin-api.models';
import { AD21Page } from './ad21-page';

describe('AD21Page', () => {
  let http: HttpTestingController;
  let routeParams: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    routeParams = new BehaviorSubject(convertToParamMap({ notificationId: '901' }));
    await TestBed.configureTestingModule({
      imports: [AD21Page],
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

  it('renders the #96 status projection and leaves delivery details unavailable', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/notifications/901/status');
    expect(request.request.headers.get('Authorization')).toBe('Bearer access-token-1');
    request.flush(successEnvelope(notification(901, 'Lịch bảo trì', 'Dịch vụ sẽ tạm dừng lúc 22:00.', ['EMAIL', 'PUSH'], 'QUEUED')));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const text = root.textContent ?? '';
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Kiểm soát và giám sát trạng thái thông báo');
    expect(root.querySelector('.detail-eyebrow')?.textContent?.trim()).toBe('Thông báo hệ thống');
    expect(text).toContain('Lịch bảo trì');
    expect(text).toContain('Dịch vụ sẽ tạm dừng lúc 22:00.');
    expect(text).toContain('QUEUED');
    expect(text).toContain('13/11/2026');
    expect(root.querySelector('.identity-grid')?.textContent).toContain('901');
    expect(root.querySelector('.identity-grid')?.textContent).toContain('Chưa liên kết');
    expect(root.querySelector('.notification-fields')?.textContent).toContain('Chưa được cung cấp cho màn hình này');
    expect(root.querySelector('.data-boundary')?.textContent).toContain('Chưa có thông tin người nhận');
    expect(Array.from(root.querySelectorAll('.channel-chip')).map((chip) => chip.textContent?.trim()))
      .toEqual(['EMAIL', 'PUSH']);
    const channelCards = Array.from(root.querySelectorAll('.channel-status-card'));
    expect(channelCards.map((card) => card.querySelector('.channel-status-name')?.textContent?.trim()))
      .toEqual(['EMAIL', 'PUSH']);
    expect(channelCards.every((card) => card.textContent?.includes('Chưa có trạng thái riêng'))).toBe(true);
    expect(root.querySelector('.identity-grid .status-badge')?.getAttribute('data-status')).toBe('QUEUED');
    expect(root.querySelector('#notification-update-note')?.textContent)
      .toContain('Chức năng cập nhật đang chờ xác nhận chính sách');
    expect(root.querySelector('.notification-action--update')?.getAttribute('aria-describedby'))
      .toBe('notification-update-note');
    expect(root.querySelector('a[href="/admin/notifications"]')).not.toBeNull();
    expect(text).not.toContain('0 / 0');
    expect(text).not.toContain('In-App');
    expect(text).not.toContain('SMTP');
    expect(text).not.toContain('Delivery count');
    expect(text).not.toContain('Đã đọc');

    const actions = Array.from(root.querySelectorAll<HTMLButtonElement>('.notification-action'));
    expect(actions.map((button) => button.textContent?.replace(/\s+/g, ' ').trim().split('Đang khóa')[0].trim())).toEqual([
      'Cập nhật bản nháp',
      'Hủy bỏ phát hành',
      'Theo dõi qua cổng tác vụ bất đồng bộ (SH-07)',
    ]);
    expect(actions[2].querySelector('.operation-label')?.textContent?.replace(/\s+/g, ' ').trim())
      .toBe('Theo dõi qua cổng tác vụ bất đồng bộ (SH-07)');
    expect(actions[2].querySelector('.operation-status')?.textContent?.trim()).toBe('Đang khóa');
    expect(root.querySelector('.operation-note')?.textContent)
      .toContain('Chưa có mã tác vụ liên kết');
    expect(actions.every((button) => button.disabled)).toBe(true);
    expect(http.match((candidate) => ['POST', 'PUT', 'PATCH', 'DELETE'].includes(candidate.method))).toHaveLength(0);
  });

  it('rejects an out-of-range notification route ID before requesting #96', async () => {
    routeParams.next(convertToParamMap({ notificationId: '9223372036854775808' }));
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Mã thông báo trên đường dẫn phải là số nguyên dương trong giới hạn signed 64-bit.');
    http.expectNone('/api/v1/admin/notifications/9223372036854775808/status');
  });

  it('preserves the int64 route path as text and suppresses an unsafe ID display', async () => {
    await signIn();
    routeParams.next(convertToParamMap({ notificationId: '9007199254740992' }));
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/notifications/9007199254740992/status');
    request.flush(successEnvelope(notification(9007199254740992, 'Thông báo mã lớn', 'Nội dung', ['PUSH'], 'SENT')));
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không thể tải trạng thái thông báo');
    expect(root.textContent).not.toContain('9007199254740992');
    expect(root.querySelector('.status-badge')).toBeNull();
  });

  it('shows the source 404 result when the notification has no status resource', async () => {
    await signIn();
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const request = http.expectOne('/api/v1/admin/notifications/901/status');
    request.flush({}, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Không thể tải trạng thái thông báo');
    expect(root.textContent).toContain('Không tìm thấy dữ liệu được yêu cầu.');
    expect(root.querySelector('a[href="/admin/notifications"]')).not.toBeNull();
  });

  it.each([
    { status: 401, message: 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.' },
    { status: 403, message: 'Tài khoản không được phép xem dữ liệu này.' },
    { status: 500, message: 'Study Server không thể tải dữ liệu lúc này.' },
  ])('shows the documented #96 error state for HTTP $status', async ({ status, message }) => {
    await signIn();
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    http.expectOne('/api/v1/admin/notifications/901/status').flush({}, {
      status,
      statusText: status === 500 ? 'Internal Server Error' : 'Request Failed',
    });
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(message);
    expect(root.querySelector('.notification-fields')).toBeNull();
    expect(root.querySelector('a[href="/admin/notifications"]')).not.toBeNull();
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

function notification(
  id: number,
  title: string,
  content: string,
  channels: AdminNotification['channels'],
  status: AdminNotification['status'],
): AdminNotification {
  return { id, title, content, channels, status, created_at: '2026-11-13T10:30:00Z' };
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
