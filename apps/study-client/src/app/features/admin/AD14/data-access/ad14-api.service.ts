import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AdminLesson,
  AdminLessonDeleteResult,
  AdminLessonStatusRequest,
  AdminLessonUpdateRequest,
} from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD14ApiService {
  private readonly api = inject(AdminApiService);

  getLesson(lessonId: string) {
    return this.api.get<AdminLesson>(STUDY_SERVER_APIS.API_083, {
      pathParams: { lesson_id: lessonId },
    });
  }

  updateLesson(lessonId: string, body: AdminLessonUpdateRequest) {
    return this.api.put<AdminLesson>(STUDY_SERVER_APIS.API_084, {
      pathParams: { lesson_id: lessonId },
      body,
    });
  }

  updateStatus(lessonId: string, body: AdminLessonStatusRequest) {
    return this.api.patch<AdminLesson>(STUDY_SERVER_APIS.API_085, {
      pathParams: { lesson_id: lessonId },
      body,
    });
  }

  deleteLesson(lessonId: string) {
    return this.api.delete<AdminLessonDeleteResult>(STUDY_SERVER_APIS.API_086, {
      pathParams: { lesson_id: lessonId },
    });
  }
}
