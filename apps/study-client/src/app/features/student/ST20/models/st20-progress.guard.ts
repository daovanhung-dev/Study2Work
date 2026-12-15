import { isStudentCourseProgress } from '../../shared/models/student-course-progress.guard';
import { toSafeStudyId } from '../../shared/models/student-api.models';
import type { StudentCourseProgress } from '../../shared/models/student-api.models';
import type { ParsedStudentProgressAggregate } from './st20-progress.models';

export function parseStudentProgressAggregate(
  value: unknown,
): ParsedStudentProgressAggregate | null {
  if (!isRecord(value) || !Array.isArray(value['courses'])) return null;

  const courses: StudentCourseProgress[] = [];
  let invalidRecordCount = 0;
  for (const item of value['courses']) {
    const courseId = isRecord(item) ? toSafeStudyId(item['course_id']) : null;
    if (!courseId || !isStudentCourseProgress(item, courseId)) {
      invalidRecordCount += 1;
      continue;
    }
    courses.push(item);
  }

  return { courses, invalidRecordCount };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
