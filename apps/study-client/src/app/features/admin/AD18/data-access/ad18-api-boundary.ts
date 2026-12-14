import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export interface AD18QuizPreview {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly questions: readonly unknown[];
}

export interface AD18QuizDeleteResult {
  readonly id: number;
  readonly status: 'deleted';
  readonly deleted_at: string;
}

export const AD18_API_BOUNDARY: AdminScreenApiBoundary = {
  apiReferences: ['#112', '#90'],
  sourceState: 'data-backed',
  sourceNote: 'GET #112 previews the exact Quiz and ordered question set; confirmed DELETE #90 checks history in one transaction, preserving attempts/answers by tombstone and hard-deleting only when no history exists. The nested request/response composition remains DERIVED from current Study source and should not be mistaken for an owner-approved catalog change.',
};

export function isAD18QuizEnvelope(
  value: unknown,
  quizId: string,
): value is ApiEnvelope<AD18QuizPreview> {
  if (!isRecord(value) || value['success'] !== true
    || value['businessCode'] !== 'DESIGN_RESOURCE_RETRIEVED'
    || !isRecord(value['meta']) || typeof value['traceId'] !== 'string') {
    return false;
  }
  const quiz = value['data'];
  const quizDataId = isRecord(quiz) ? quiz['id'] : undefined;
  const courseId = isRecord(quiz) ? quiz['course_id'] : undefined;
  return isRecord(quiz)
    && typeof quizDataId === 'number'
    && Number.isSafeInteger(quizDataId)
    && quizDataId > 0
    && String(quizDataId) === quizId
    && typeof courseId === 'number'
    && Number.isSafeInteger(courseId)
    && courseId > 0
    && typeof quiz['title'] === 'string'
    && Array.isArray(quiz['questions'])
    && quiz['questions'].every(isRecord);
}

export function isAD18DeleteEnvelope(
  value: unknown,
  quizId: string,
): value is ApiEnvelope<AD18QuizDeleteResult> {
  if (!isRecord(value) || value['success'] !== true
    || value['businessCode'] !== 'DESIGN_RESOURCE_DELETED'
    || !isRecord(value['meta']) || typeof value['traceId'] !== 'string') {
    return false;
  }
  const result = value['data'];
  const resultId = isRecord(result) ? result['id'] : undefined;
  return isRecord(result)
    && typeof resultId === 'number'
    && Number.isSafeInteger(resultId)
    && resultId > 0
    && String(resultId) === quizId
    && result['status'] === 'deleted'
    && typeof result['deleted_at'] === 'string'
    && Number.isFinite(Date.parse(result['deleted_at']));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
