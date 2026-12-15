import type { StudentCourseProgress } from '../../shared/models/student-api.models';

export interface StudentProgressAggregate {
  courses: StudentCourseProgress[];
}

export interface ParsedStudentProgressAggregate {
  courses: StudentCourseProgress[];
  invalidRecordCount: number;
}
