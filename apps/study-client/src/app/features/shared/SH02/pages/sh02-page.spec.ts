import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';

import { SH02LoginService } from '../data-access/sh02-login.service';
import { SH02Page } from './sh02-page';

describe('SH02Page', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SH02Page],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the labeled required fields with login available', () => {
    const fixture = TestBed.createComponent(SH02Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const email = root.querySelector<HTMLInputElement>('#login-email');
    const password = root.querySelector<HTMLInputElement>('#login-password');
    const submit = root.querySelector<HTMLButtonElement>('.submit-button');

    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Đăng nhập');
    expect(email?.required).toBe(true);
    expect(email?.type).toBe('email');
    expect(email?.autocomplete).toBe('username');
    expect(password?.required).toBe(true);
    expect(password?.type).toBe('password');
    expect(password?.autocomplete).toBe('current-password');
    expect(submit?.disabled).toBe(false);
  });

  it('toggles password visibility without changing its value', () => {
    const fixture = TestBed.createComponent(SH02Page);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const password = root.querySelector<HTMLInputElement>('#login-password')!;
    const toggle = root.querySelector<HTMLButtonElement>('.password-toggle')!;
    password.value = 'unchanged-secret';

    toggle.click();
    fixture.detectChanges();

    expect(password.type).toBe('text');
    expect(password.value).toBe('unchanged-secret');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Ẩn mật khẩu');

    toggle.click();
    fixture.detectChanges();

    expect(password.type).toBe('password');
    expect(password.value).toBe('unchanged-secret');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
  });

  it('prevents native form submission from sending credentials in the URL', () => {
    const fixture = TestBed.createComponent(SH02Page);
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(submitEvent);

    expect(submitEvent.defaultPrevented).toBe(true);
  });

  it('trims email while preserving password whitespace and blocks duplicate submits (SH-02-YC-004)', async () => {
    const pending$ = new Subject<string>();
    const login = vi.fn(() => pending$.asObservable());
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [SH02Page],
      providers: [provideRouter([]), { provide: SH02LoginService, useValue: { login } }],
    }).compileComponents();

    const fixture = TestBed.createComponent(SH02Page);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const form = root.querySelector('form') as HTMLFormElement;
    const email = root.querySelector<HTMLInputElement>('#login-email')!;
    const password = root.querySelector<HTMLInputElement>('#login-password')!;
    email.value = '  student@example.test  ';
    password.value = '  keep-spaces  ';

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(login).toHaveBeenCalledTimes(1);
    expect(login).toHaveBeenCalledWith('student@example.test', '  keep-spaces  ');
    pending$.complete();
  });

  it('maps HTTP 422 validation errors to email and password fields (SH-02-EV-005)', async () => {
    const login = vi.fn(() =>
      throwError(
        () =>
          new HttpErrorResponse({
            status: 422,
            error: {
              success: false,
              businessCode: 'DESIGN_VALIDATION_ERROR',
              message: 'Dữ liệu đăng nhập không hợp lệ.',
              meta: {
                fieldErrors: [
                  { field: 'email', message: 'Email không đúng định dạng.' },
                  { field: 'password', message: 'Mật khẩu không hợp lệ.' },
                ],
              },
            },
          }),
      ),
    );
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [SH02Page],
      providers: [provideRouter([]), { provide: SH02LoginService, useValue: { login } }],
    }).compileComponents();

    const fixture = TestBed.createComponent(SH02Page);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const form = root.querySelector('form') as HTMLFormElement;
    root.querySelector<HTMLInputElement>('#login-email')!.value = 'student@example.test';
    root.querySelector<HTMLInputElement>('#login-password')!.value = 'secret';

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.emailError()).toBe('Email không đúng định dạng.');
    expect(fixture.componentInstance.passwordError()).toBe('Mật khẩu không hợp lệ.');
    expect(fixture.componentInstance.loginError()).not.toBeNull();
  });
});
