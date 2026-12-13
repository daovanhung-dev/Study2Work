import type { StudentCourseProgress } from './student-api.models';
import { toSafeStudyId } from './student-api.models';

export function isStudentCourseProgress(
  value: unknown,
  courseId: string,
): value is StudentCourseProgress {
  if (typeof value !== 'object' || value === null) return false;
  const progress = value as Record<string, unknown>;
  const completedLessons = progress['completed_lessons'];
  const totalLessons = progress['total_lessons'];
  const completedQuizzes = progress['completed_quizzes'];
  const totalQuizzes = progress['total_quizzes'];
  const completedAssignments = progress['completed_assignments'];
  const totalAssignments = progress['total_assignments'];
  const counts = [
    completedLessons,
    totalLessons,
    completedQuizzes,
    totalQuizzes,
    completedAssignments,
    totalAssignments,
  ];
  if (!counts.every(isNonnegativeSafeInteger)) return false;
  const completed =
    (completedLessons as number) + (completedQuizzes as number) + (completedAssignments as number);
  const total = (totalLessons as number) + (totalQuizzes as number) + (totalAssignments as number);
  return (
    typeof progress['course_id'] === 'string' &&
    toSafeStudyId(progress['course_id']) === courseId &&
    Number.isSafeInteger(completed) &&
    Number.isSafeInteger(total) &&
    (completedLessons as number) <= (totalLessons as number) &&
    (completedQuizzes as number) <= (totalQuizzes as number) &&
    (completedAssignments as number) <= (totalAssignments as number) &&
    progress['progress_percent'] === (total > 0 ? Math.floor((completed * 100) / total) : 0) &&
    progress['has_content'] === total > 0 &&
    validCheckpoints(progress)
  );
}

function isNonnegativeSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function validCheckpoints(progress: Record<string, unknown>): boolean {
  const value = progress['lessons'];
  if (value === undefined)
    return progress['resume_lesson_id'] === undefined || progress['resume_lesson_id'] === null;
  if (!Array.isArray(value)) return false;
  const ids = new Set<string>();
  for (const item of value) {
    if (!item || typeof item !== 'object') return false;
    const id = toSafeStudyId(item.id);
    if (
      !id ||
      ids.has(id) ||
      typeof item.title !== 'string' ||
      !Number.isSafeInteger(item.order) ||
      !['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'].includes(item.status) ||
      !Number.isInteger(item.progress_percent) ||
      item.progress_percent < 0 ||
      item.progress_percent > 100 ||
      !Number.isInteger(item.position) ||
      item.position < 0
    )
      return false;
    ids.add(id);
  }
  const resume = progress['resume_lesson_id'];
  return resume === null || resume === undefined || ids.has(toSafeStudyId(resume) ?? '');
}
