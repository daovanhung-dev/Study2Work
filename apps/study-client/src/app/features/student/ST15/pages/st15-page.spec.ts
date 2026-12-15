import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Subject, of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ST14AttemptService } from '../../ST14/data-access/st14-attempt.service';
import { ST15SubmitService } from '../data-access/st15-submit.service';
import { ST15Page } from './st15-page';

@Component({ template: '<main data-screen-id="ST-16">ST-16 destination</main>' })
class ST16DestinationStub {}

describe('ST15Page', () => {
  let submitAttempt: ReturnType<typeof vi.fn>;
  let flushPending: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    submitAttempt = vi.fn();
    flushPending = vi.fn(() => of(undefined));

    await TestBed.configureTestingModule({
      imports: [ST15Page, ST16DestinationStub],
      providers: [
        provideRouter([
          { path: 'student/attempts/:attemptId/submit', component: ST15Page },
          { path: 'student/attempts/:attemptId/result', component: ST16DestinationStub },
          { path: 'student', component: ST16DestinationStub },
        ]),
        { provide: ST14AttemptService, useValue: { flushPending } },
        { provide: ST15SubmitService, useValue: { submit: submitAttempt } },
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('submits only after confirmation and opens the result after an accepted response', async () => {
    const pendingFlush = new Subject<void>();
    flushPending.mockReturnValue(pendingFlush.asObservable());
    submitAttempt.mockReturnValue(of(apiEnvelope(submittedAttempt(42))));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);

    expect(submitAttempt).not.toHaveBeenCalled();

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('.quiz-backdrop')).not.toBeNull();
    expect(root.querySelector('.confirm-dialog')).not.toBeNull();
    expect(root.querySelector('main[data-screen-id="ST-15"]')).not.toBeNull();
    findSubmitButton(root).click();
    harness.fixture.detectChanges();
    expect(flushPending).toHaveBeenCalledExactlyOnceWith('42');
    expect(submitAttempt).not.toHaveBeenCalled();
    expect(findSubmitButton(root).disabled).toBe(true);

    pendingFlush.next();
    pendingFlush.complete();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(submitAttempt).toHaveBeenCalledTimes(1);
    expect(submitAttempt).toHaveBeenCalledWith('42');
    expect(TestBed.inject(Router).url).toBe('/student/attempts/42/result');
    expect((harness.routeNativeElement as HTMLElement).textContent).toContain('ST-16 destination');
  });

  it('does not submit when pending answers cannot be confirmed saved', async () => {
    flushPending.mockReturnValue(throwError(() => new Error('answer save failed')));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);

    const root = harness.routeNativeElement as HTMLElement;
    findSubmitButton(root).click();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(flushPending).toHaveBeenCalledExactlyOnceWith('42');
    expect(submitAttempt).not.toHaveBeenCalled();
    expect(root.querySelector('[role="alert"]')?.textContent)
      .toContain('Chưa thể xác nhận mọi câu trả lời đã được lưu.');
    expect(root.querySelector('a[href="/student/attempts/42/result"]')).toBeNull();
  });

  it('does not start submission if the user leaves while the answer flush is pending', async () => {
    const pendingFlush = new Subject<void>();
    flushPending.mockReturnValue(pendingFlush.asObservable());

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);
    findSubmitButton(harness.routeNativeElement as HTMLElement).click();

    await harness.navigateByUrl('/student', ST16DestinationStub);
    pendingFlush.next();
    pendingFlush.complete();
    await harness.fixture.whenStable();

    expect(submitAttempt).not.toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/student');
  });

  it('does not show a false outcome marker or result link for an invalid attempt ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/not-a-number/submit', ST15Page);

    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Không tìm thấy lượt làm này.');
    expect(root.textContent).not.toContain('Chưa thể xác nhận bài đã được nộp.');
    expect(root.textContent).not.toContain('Bài kiểm tra đã được đóng.');
    expect(root.querySelector('a[href="/student/attempts/not-a-number/result"]')).toBeNull();
    expect(findSubmitButton(root).disabled).toBe(true);
    expect(submitAttempt).not.toHaveBeenCalled();
  });

  it('ignores a second activation while the submit request is pending', async () => {
    const pending = new Subject<unknown>();
    submitAttempt.mockReturnValue(pending);

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);

    const root = harness.routeNativeElement as HTMLElement;
    const submitButton = findSubmitButton(root);
    submitButton.click();
    harness.fixture.detectChanges();

    expect(submitAttempt).toHaveBeenCalledTimes(1);
    expect(submitAttempt).toHaveBeenCalledWith('42');
    expect(submitButton.disabled).toBe(true);

    submitButton.click();
    expect(submitAttempt).toHaveBeenCalledTimes(1);

    pending.complete();
  });

  it('blocks a blind repeat and stays on the submit page after a network error', async () => {
    submitAttempt.mockReturnValue(
      throwError(() => new HttpErrorResponse({ status: 0, statusText: 'Unknown Error' })),
    );

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);

    const root = harness.routeNativeElement as HTMLElement;
    const submitButton = findSubmitButton(root);
    submitButton.click();
    harness.fixture.detectChanges();

    expect(submitAttempt).toHaveBeenCalledTimes(1);
    expect(submitButton.disabled).toBe(true);
    expect(TestBed.inject(Router).url).toBe('/student/attempts/42/submit');

    submitButton.click();
    expect(submitAttempt).toHaveBeenCalledTimes(1);
  });

  it('shows a generic conflict without claiming submission or offering a result link', async () => {
    submitAttempt.mockReturnValue(
      throwError(() => new HttpErrorResponse({ status: 409, statusText: 'Conflict' })),
    );

    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/student/attempts/42/submit', ST15Page);

    const root = harness.routeNativeElement as HTMLElement;
    const submitButton = findSubmitButton(root);
    submitButton.click();
    harness.fixture.detectChanges();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    expect(submitAttempt).toHaveBeenCalledTimes(1);
    expect(submitButton.disabled).toBe(true);
    expect(page.conflictedAttemptId()).toBe('42');
    expect(page.resultCheckAttemptId()).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent)
      .toContain('Không thể xử lý yêu cầu nộp bài');
    expect(root.querySelector('a[href="/student/attempts/42/result"]')).toBeNull();
    expect(TestBed.inject(Router).url).toBe('/student/attempts/42/submit');
  });
});

function findSubmitButton(root: HTMLElement): HTMLButtonElement {
  const button = root.querySelector('button.api-button:not(.secondary)');
  if (!(button instanceof HTMLButtonElement)) throw new Error('ST-15 submit button is missing.');
  return button;
}

function submittedAttempt(id: number) {
  return {
    id,
    quiz_id: 7,
    status: 'GRADED',
    started_at: '2026-11-27T03:00:00Z',
    submitted_at: '2026-11-27T03:05:00Z',
    score: 100,
    passed: true,
    answers: [],
  };
}

function apiEnvelope(data: ReturnType<typeof submittedAttempt>) {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_UPDATED',
    message: 'Attempt submitted.',
    data,
    meta: {},
    traceId: 'st15-test',
  };
}
