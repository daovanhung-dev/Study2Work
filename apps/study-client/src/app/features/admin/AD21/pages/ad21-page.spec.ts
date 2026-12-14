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
      .toContain('Chỉ có thể chỉnh sửa khi trạng thái tổng hợp là QUEUED');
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
      'Chỉnh sửa thông báo',
      'Xóa thông báo',
      'Theo dõi qua cổng tác vụ bất đồng bộ (SH-07)',
    ]);
    expect(actions[2].querySelector('.operation-label')?.textContent?.replace(/\s+/g, ' ').trim())
      .toBe('Theo dõi qua cổng tác vụ bất đồng bộ (SH-07)');
    expect(actions[2].querySelector('.operation-status')?.textContent?.trim()).toBe('Đang khóa');
    expect(root.querySelector('.operation-note')?.textContent)
      .toContain('Chưa có mã tác vụ liên kết');
    expect(actions[0].disabled).toBe(false);
    expect(actions[1].disabled).toBe(false);
    expect(actions[2].disabled).toBe(true);
    expect(http.match((candidate) => ['POST', 'PUT', 'PATCH', 'DELETE'].includes(candidate.method))).toHaveLength(0);
  });

  it('updates only title and content through #94 and renders the returned projection', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--update')!.click();
    fixture.detectChanges();

    expect(root.querySelector<HTMLInputElement>('#notification-title')?.value).toBe('Lịch bảo trì');
    expect(root.querySelector<HTMLTextAreaElement>('#notification-content')?.value)
      .toBe('Dịch vụ sẽ tạm dừng lúc 22:00.');
    setInput(root, '#notification-title', 'Lịch hệ thống mới');
    setInput(root, '#notification-content', 'Dịch vụ hoạt động bình thường.');
    root.querySelector<HTMLButtonElement>('.notification-action--primary')!.click();
    fixture.detectChanges();

    const request = http.expectOne('/api/v1/admin/notifications/901');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      title: 'Lịch hệ thống mới',
      content: 'Dịch vụ hoạt động bình thường.',
    });
    expect(request.request.body).not.toHaveProperty('channels');
    request.flush({
      ...successEnvelope(notification(
        901,
        'Lịch hệ thống mới',
        'Dịch vụ hoạt động bình thường.',
        ['EMAIL', 'PUSH'],
        'QUEUED',
      )),
      businessCode: 'DESIGN_RESOURCE_UPDATED',
    });
    fixture.detectChanges();

    expect(root.querySelector('.notification-field')?.textContent).toContain('Lịch hệ thống mới');
    expect(root.querySelector('.notification-action-feedback[role="status"]')?.textContent)
      .toContain('Đã lưu thay đổi thông báo');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--update')?.disabled).toBe(false);
    http.expectNone('/api/v1/admin/notifications/901');
  });

  it('requires #96 refresh after #94 rejects a notification whose deliveries are no longer queued', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--update')!.click();
    fixture.detectChanges();
    setInput(root, '#notification-title', 'Changed title');
    root.querySelector<HTMLButtonElement>('.notification-action--primary')!.click();
    fixture.detectChanges();

    http.expectOne('/api/v1/admin/notifications/901').flush({
      ...successEnvelope(null),
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      data: null,
      meta: { fieldErrors: [{ field: 'notification_id', code: 'NOTIFICATION_NOT_EDITABLE', message: 'Delivery is no longer queued.' }] },
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();

    expect(root.querySelector('[role="alert"]')?.textContent)
      .toContain('delivery không còn ở trạng thái QUEUED');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--primary')?.disabled).toBe(true);
    root.querySelector<HTMLButtonElement>('.notification-action-feedback button')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901/status')
      .flush(successEnvelope(notification(901, 'Lịch bảo trì', 'Đã bắt đầu gửi.', ['EMAIL', 'PUSH'], 'SENT')));
    fixture.detectChanges();

    expect(root.textContent).toContain('Đã bắt đầu gửi.');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--update')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('.notification-action--cancel')?.disabled).toBe(true);
    expect(root.querySelector('.notification-action-feedback[role="alert"]')?.textContent)
      .toContain('Dữ liệu trạng thái mới nhất đã được tải lại');
  });

  it('deletes only after explicit acknowledgment and validates the #95 result', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--cancel')!.click();
    fixture.detectChanges();

    const confirm = root.querySelector<HTMLButtonElement>('.notification-action--danger')!;
    expect(confirm.disabled).toBe(true);
    const acknowledgment = root.querySelector<HTMLInputElement>('.notification-confirm-check input')!;
    acknowledgment.checked = true;
    acknowledgment.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    expect(confirm.disabled).toBe(false);
    confirm.click();
    fixture.detectChanges();

    const request = http.expectOne('/api/v1/admin/notifications/901');
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toBeNull();
    request.flush({
      ...successEnvelope({ id: 901, status: 'deleted', deleted_at: '2026-12-14T08:00:00Z' }),
      businessCode: 'DESIGN_RESOURCE_DELETED',
    });
    fixture.detectChanges();

    expect(fixture.componentInstance.actionStatus()).toBe('deleted');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Thông báo đã được xóa');
    expect(root.querySelector('a[href="/admin/notifications"]')).not.toBeNull();
    http.expectNone('/api/v1/admin/notifications/901');
  });

  it('shows #95 eligibility denial and blocks further mutations until #96 is reloaded', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--cancel')!.click();
    fixture.detectChanges();
    const acknowledgment = root.querySelector<HTMLInputElement>('.notification-confirm-check input')!;
    acknowledgment.checked = true;
    acknowledgment.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.notification-action--danger')!.click();
    fixture.detectChanges();

    http.expectOne('/api/v1/admin/notifications/901').flush({
      ...successEnvelope(null),
      success: false,
      businessCode: 'DESIGN_VALIDATION_ERROR',
      data: null,
      meta: { fieldErrors: [{ field: 'notification_id', code: 'NOTIFICATION_NOT_CANCELLABLE', message: 'Delivery is not queued.' }] },
    }, { status: 422, statusText: 'Unprocessable Entity' });
    fixture.detectChanges();

    expect(root.querySelector('[role="alert"]')?.textContent).toContain('tất cả phải còn QUEUED');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--cancel')?.disabled).toBe(true);
    root.querySelector<HTMLButtonElement>('.notification-action-feedback button')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901/status')
      .flush(successEnvelope(notification(901, 'Lịch bảo trì', 'Đã lỗi một kênh.', ['EMAIL', 'PUSH'], 'FAILED')));
    fixture.detectChanges();

    expect(root.querySelector('.status-badge')?.textContent).toContain('FAILED');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--cancel')?.disabled).toBe(true);
  });

  it('reconciles an unknown #94 outcome from current #96 state before enabling writes', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--update')!.click();
    fixture.detectChanges();
    setInput(root, '#notification-title', 'Attempted update');
    root.querySelector<HTMLButtonElement>('.notification-action--primary')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901').error(new ProgressEvent('network error'));
    fixture.detectChanges();

    expect(root.querySelector<HTMLButtonElement>('.notification-action--primary')?.disabled).toBe(true);
    root.querySelector<HTMLButtonElement>('.notification-action-feedback button')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901/status')
      .flush(successEnvelope(notification(901, 'Value from server', 'Fresh content.', ['EMAIL'], 'QUEUED')));
    fixture.detectChanges();

    expect(root.querySelector('.notification-field')?.textContent).toContain('Value from server');
    expect(root.querySelector<HTMLButtonElement>('.notification-action--update')?.disabled).toBe(false);
    expect(root.querySelector('.notification-action-feedback[role="alert"]')?.textContent)
      .toContain('Dữ liệu trạng thái mới nhất đã được tải lại');
  });

  it('confirms an unknown #95 outcome when #96 subsequently returns 404', async () => {
    await signIn();
    const fixture = await loadNotification();
    const root = fixture.nativeElement as HTMLElement;
    root.querySelector<HTMLButtonElement>('.notification-action--cancel')!.click();
    fixture.detectChanges();
    const acknowledgment = root.querySelector<HTMLInputElement>('.notification-confirm-check input')!;
    acknowledgment.checked = true;
    acknowledgment.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('.notification-action--danger')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901').error(new ProgressEvent('network error'));
    fixture.detectChanges();

    expect(root.querySelector<HTMLButtonElement>('.notification-action--cancel')?.disabled).toBe(true);
    root.querySelector<HTMLButtonElement>('.notification-action-feedback button')!.click();
    fixture.detectChanges();
    http.expectOne('/api/v1/admin/notifications/901/status').flush({}, {
      status: 404,
      statusText: 'Not Found',
    });
    fixture.detectChanges();

    expect(fixture.componentInstance.actionStatus()).toBe('deleted');
    expect(root.querySelector('[role="status"]')?.textContent)
      .toContain('Đã xác nhận thông báo không còn trong hệ thống');
  });

  it('rejects an out-of-range notification route ID before requesting #96', async () => {
    routeParams.next(convertToParamMap({ notificationId: '9223372036854775808' }));
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Mã thông báo không hợp lệ.');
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

  async function loadNotification(status: AdminNotification['status'] = 'QUEUED') {
    const fixture = TestBed.createComponent(AD21Page);
    fixture.detectChanges();
    await fixture.whenStable();
    http.expectOne('/api/v1/admin/notifications/901/status')
      .flush(successEnvelope(notification(901, 'Lịch bảo trì', 'Dịch vụ sẽ tạm dừng lúc 22:00.', ['EMAIL', 'PUSH'], status)));
    fixture.detectChanges();
    return fixture;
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

function setInput(root: HTMLElement, selector: string, value: string): void {
  const input = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);
  if (!input) throw new Error(`Missing ${selector}`);
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
