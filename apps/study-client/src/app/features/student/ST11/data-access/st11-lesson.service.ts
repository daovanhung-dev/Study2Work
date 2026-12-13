import { Injectable, inject } from '@angular/core';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type { StudentLesson, StudentCourseProgress } from '../../shared/models/student-api.models';

@Injectable({ providedIn: 'root' })
export class ST11LessonService {
  private readonly api = inject(StudentApiService);
  saveProgress(lessonId: string, body: { position: number; percent: number; completed: boolean }) {
    return this.api.request<StudentLesson>(STUDY_SERVER_APIS.API_025, {
      pathParams: { lesson_id: lessonId },
      body,
    });
  }
  courseProgress(courseId: string) {
    return this.api.request<StudentCourseProgress>(STUDY_SERVER_APIS.API_037, {
      pathParams: { course_id: courseId },
    });
  }

  complete(lessonId: string) {
    return this.api.request<StudentLesson>(STUDY_SERVER_APIS.API_025, {
      pathParams: { lesson_id: lessonId },
      body: { percent: 100, completed: true },
    });
  }

  next(lessonId: string) {
    return this.api.request<StudentLesson>(STUDY_SERVER_APIS.API_027, {
      pathParams: { lesson_id: lessonId },
    });
  }

  lesson(lessonId: string) {
    return this.api.request<StudentLesson>(STUDY_SERVER_APIS.API_024, {
      pathParams: { lesson_id: lessonId },
    });
  }
}
