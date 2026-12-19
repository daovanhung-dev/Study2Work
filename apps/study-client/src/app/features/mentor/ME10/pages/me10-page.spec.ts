import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { MentorSubmission } from '../../shared/models/mentor-api.models';
import { ME10SubmissionReviewService } from '../data-access/me10-submission-review.service';
import { ME10Page } from './me10-page';

describe('ME10Page', () => {
  let detail: ReturnType<typeof vi.fn>;
  let grade: ReturnType<typeof vi.fn>;
  let feedback: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    detail = vi.fn(() => of(envelope(submission())));
    grade = vi.fn();
    feedback = vi.fn();
    await TestBed.configureTestingModule({
      imports: [ME10Page],
      providers: [
        provideRouter([{ path: 'mentor/submissions/:submissionId', component: ME10Page }]),
        { provide: ME10SubmissionReviewService, useValue: { detail, grade, feedback } },
      ],
    }).compileComponents();
  });

  it('requires a nonnegative integer before enabling grade submission', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/submissions/17', ME10Page);
    const root = harness.routeNativeElement as HTMLElement;
    const scoreInput = root.querySelector<HTMLInputElement>('#me10-score')!;
    const saveButton = root.querySelector<HTMLButtonElement>('.me10-form .mentor-button--primary')!;

    scoreInput.value = '2.5';
    scoreInput.dispatchEvent(new Event('input'));
    harness.fixture.detectChanges();
    expect(saveButton.disabled).toBe(true);
    expect(grade).not.toHaveBeenCalled();

    scoreInput.value = '4';
    scoreInput.dispatchEvent(new Event('input'));
    harness.fixture.detectChanges();
    expect(saveButton.disabled).toBe(false);
  });

  it('saves the grade from API #56 and shows the returned score', async () => {
    grade.mockReturnValue(of(envelope(submission({ score: '8' }), 'DESIGN_RESOURCE_UPDATED')));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/submissions/17', ME10Page);
    const root = harness.routeNativeElement as HTMLElement;
    const scoreInput = root.querySelector<HTMLInputElement>('#me10-score')!;
    scoreInput.value = '8';
    scoreInput.dispatchEvent(new Event('input'));
    harness.routeDebugElement!.query(By.css('.me10-form .mentor-button--primary')).triggerEventHandler('click');
    harness.fixture.detectChanges();

    expect(grade).toHaveBeenCalledWith('17', 8, '');
    expect(root.querySelector('.me10-score-value strong')?.textContent).toContain('8');
    expect(root.textContent).toContain('Điểm đã được lưu.');
  });

  it('maps a server score-range rejection to a recoverable field error', async () => {
    grade.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 422 })));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/submissions/17', ME10Page);
    const root = harness.routeNativeElement as HTMLElement;
    const scoreInput = root.querySelector<HTMLInputElement>('#me10-score')!;
    scoreInput.value = '999';
    scoreInput.dispatchEvent(new Event('input'));
    harness.routeDebugElement!.query(By.css('.me10-form .mentor-button--primary')).triggerEventHandler('click');
    harness.fixture.detectChanges();

    expect(root.querySelector('.me10-form-error')?.textContent).toContain('vượt thang điểm');
    expect(root.querySelector('.me10-submission')?.textContent).toContain('Bài làm mẫu');
  });

  it('keeps a saved grade when feedback fails and retries only feedback', async () => {
    grade.mockReturnValue(of(envelope(submission({ score: '7' }), 'DESIGN_RESOURCE_UPDATED')));
    feedback
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 500 })))
      .mockReturnValueOnce(of(envelope(submission({ score: '7', feedback: 'Tiến bộ tốt.' }), 'DESIGN_RESOURCE_UPDATED')));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/submissions/17', ME10Page);
    const root = harness.routeNativeElement as HTMLElement;
    const scoreInput = root.querySelector<HTMLInputElement>('#me10-score')!;
    scoreInput.value = '7';
    scoreInput.dispatchEvent(new Event('input'));
    harness.routeDebugElement!.query(By.css('.me10-form .mentor-button--primary')).triggerEventHandler('click');
    harness.fixture.detectChanges();

    const feedbackInput = root.querySelector<HTMLTextAreaElement>('#me10-feedback')!;
    feedbackInput.value = 'Tiến bộ tốt.';
    feedbackInput.dispatchEvent(new Event('input'));
    harness.routeDebugElement!.queryAll(By.css('.me10-form .mentor-button--primary'))[1].triggerEventHandler('click');
    harness.fixture.detectChanges();
    expect(root.querySelector('.me10-score-value strong')?.textContent).toContain('7');
    expect(root.textContent).toContain('Chưa thể lưu thay đổi');

    harness.routeDebugElement!.queryAll(By.css('.me10-form .mentor-button--primary'))[1].triggerEventHandler('click');
    harness.fixture.detectChanges();
    expect(grade).toHaveBeenCalledTimes(1);
    expect(feedback).toHaveBeenCalledTimes(2);
    expect(root.textContent).toContain('Nhận xét đã được lưu.');
    expect(TestBed.inject(Router).url).toBe('/mentor/submissions/17');
  });
});

function submission(overrides: Partial<MentorSubmission> = {}): MentorSubmission {
  return {
    id: 17,
    assignment_id: 9,
    user_id: 42,
    content: 'Bài làm mẫu',
    files: [],
    status: 'SUBMITTED',
    submitted_at: '2026-12-17T03:00:00Z',
    score: null,
    feedback: null,
    ...overrides,
  };
}

function envelope(
  data: MentorSubmission,
  businessCode = 'DESIGN_RESOURCE_RETRIEVED',
): ApiEnvelope<MentorSubmission> {
  return {
    success: true,
    businessCode,
    message: 'Submission retrieved.',
    data,
    meta: {},
    traceId: '00000000-0000-4000-8000-000000000000',
  };
}
