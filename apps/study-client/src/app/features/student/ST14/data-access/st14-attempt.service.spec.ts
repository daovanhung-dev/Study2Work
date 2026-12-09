import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import { ST14AttemptService } from './st14-attempt.service';

describe('ST14AttemptService', () => {
  let request: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    request = vi.fn().mockReturnValue(of({ success: true, data: {} }));

    await TestBed.configureTestingModule({
      providers: [
        ST14AttemptService,
        { provide: StudentApiService, useValue: { request } },
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('maps the route quiz ID to API #28', () => {
    TestBed.inject(ST14AttemptService).quiz('28').subscribe();

    expect(request).toHaveBeenCalledExactlyOnceWith(STUDY_SERVER_APIS.API_028, {
      pathParams: { quiz_id: '28' },
    });
  });

  it('maps the route attempt and current answer payload to API #30', () => {
    TestBed.inject(ST14AttemptService).save('501', 31, [101, 102]).subscribe();

    expect(request).toHaveBeenCalledExactlyOnceWith(STUDY_SERVER_APIS.API_030, {
      pathParams: { attempt_id: '501' },
      body: { question_id: 31, choice_ids: [101, 102] },
    });
  });

  it('waits for pending #30 writes and their validated outcome before completing a flush', () => {
    const pending = new Subject<unknown>();
    request.mockReturnValueOnce(pending.asObservable());
    const service = TestBed.inject(ST14AttemptService);
    let flushed = false;

    service.save('501', 31, [101]).subscribe(() => {
      service.recordSaveOutcome('501', 31, true);
    });
    service.flushPending('501').subscribe(() => (flushed = true));

    expect(flushed).toBe(false);
    pending.next({ success: true, businessCode: 'DESIGN_RESOURCE_UPDATED' });
    pending.complete();

    expect(flushed).toBe(true);
  });

  it('blocks flush after a failed or unresolved answer and clears it only after a saved retry', () => {
    const service = TestBed.inject(ST14AttemptService);
    let failedFlush = false;

    service.recordSaveOutcome('501', 31, false);
    service.flushPending('501').subscribe({ error: () => (failedFlush = true) });
    expect(failedFlush).toBe(true);

    service.recordSaveOutcome('501', 31, true);
    let successfulFlush = false;
    service.flushPending('501').subscribe(() => (successfulFlush = true));
    expect(successfulFlush).toBe(true);
  });

  it('keeps an unanswered failed request unresolved after its observable errors', () => {
    request.mockReturnValueOnce(throwError(() => new Error('network failure')));
    const service = TestBed.inject(ST14AttemptService);
    let saveFailed = false;
    let flushFailed = false;

    service.save('501', 31, [101]).subscribe({ error: () => (saveFailed = true) });
    service.flushPending('501').subscribe({ error: () => (flushFailed = true) });

    expect(saveFailed).toBe(true);
    expect(flushFailed).toBe(true);
  });
});
