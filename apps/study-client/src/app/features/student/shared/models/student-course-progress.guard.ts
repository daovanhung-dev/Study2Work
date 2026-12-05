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
    progress['has_content'] === (total > 0)
  );
}

function isNonnegativeSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}
