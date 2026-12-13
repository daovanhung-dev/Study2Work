import { Injectable, inject } from '@angular/core';
import {
  Observable,
  catchError,
  defaultIfEmpty,
  finalize,
  forkJoin,
  map,
  mergeMap,
  of,
  shareReplay,
  take,
  throwError,
} from 'rxjs';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type { StudentQuiz, StudentQuizAttempt } from '../../shared/models/student-api.models';

@Injectable({ providedIn: 'root' })
export class ST14AttemptService {
  private readonly api = inject(StudentApiService);
  attempt(attemptId: string) {
    return this.api.request<StudentQuizAttempt>(STUDY_SERVER_APIS.API_111, {
      pathParams: { attempt_id: attemptId },
    });
  }
  private readonly pendingSaves = new Map<string, Set<Observable<unknown>>>();
  private readonly saveStates = new Map<string, Map<number, 'pending' | 'failed'>>();

  quiz(quizId: string) {
    return this.api.request<StudentQuiz>(STUDY_SERVER_APIS.API_028, {
      pathParams: { quiz_id: quizId },
    });
  }

  save(attemptId: string, questionId: number, choiceIds: number[] | null) {
    this.statesFor(attemptId).set(questionId, 'pending');

    let request$: Observable<ApiEnvelope<StudentQuizAttempt>>;
    request$ = this.api
      .request<StudentQuizAttempt>(STUDY_SERVER_APIS.API_030, {
        pathParams: { attempt_id: attemptId },
        body: { question_id: questionId, choice_ids: choiceIds },
      })
      .pipe(
        finalize(() => {
          this.removePendingSave(attemptId, request$);
          if (this.saveStates.get(attemptId)?.get(questionId) === 'pending') {
            this.statesFor(attemptId).set(questionId, 'failed');
          }
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );

    const pending = this.pendingSaves.get(attemptId) ?? new Set<Observable<unknown>>();
    pending.add(request$);
    this.pendingSaves.set(attemptId, pending);
    return request$;
  }

  recordSaveOutcome(attemptId: string, questionId: number, saved: boolean): void {
    if (!saved) {
      this.statesFor(attemptId).set(questionId, 'failed');
      return;
    }

    const states = this.saveStates.get(attemptId);
    states?.delete(questionId);
    if (states?.size === 0) this.saveStates.delete(attemptId);
  }

  flushPending(attemptId: string): Observable<void> {
    const pending = [...(this.pendingSaves.get(attemptId) ?? [])];
    const settled = pending.map((request$) =>
      request$.pipe(
        take(1),
        map(() => true),
        catchError(() => of(false)),
        defaultIfEmpty(false),
      ),
    );
    const results$ = settled.length ? forkJoin(settled) : of([]);

    return results$.pipe(
      mergeMap((results) => {
        if (
          results.some((success) => !success) ||
          (this.saveStates.get(attemptId)?.size ?? 0) > 0
        ) {
          return throwError(() => new Error('Answer saves are not confirmed.'));
        }
        return of(undefined);
      }),
    );
  }

  private statesFor(attemptId: string): Map<number, 'pending' | 'failed'> {
    const states = this.saveStates.get(attemptId) ?? new Map<number, 'pending' | 'failed'>();
    this.saveStates.set(attemptId, states);
    return states;
  }

  private removePendingSave(attemptId: string, request$: Observable<unknown>): void {
    const pending = this.pendingSaves.get(attemptId);
    pending?.delete(request$);
    if (pending?.size === 0) this.pendingSaves.delete(attemptId);
  }
}
