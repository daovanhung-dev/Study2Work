import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminCategory, AdminCourse, AdminCourseUpdateRequest, AdminPage } from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD08ApiService {
  private readonly api = inject(AdminApiService);

  getCourse(courseId: string) {
    return this.api.get<AdminPage<AdminCourse>>(STUDY_SERVER_APIS.API_074, {
      pathParams: { course_id: courseId },
    });
  }

  updateCourse(courseId: string, body: AdminCourseUpdateRequest) {
    return this.api.put<AdminPage<AdminCourse>>(STUDY_SERVER_APIS.API_075, {
      pathParams: { course_id: courseId },
      body,
    });
  }

  getCategories() {
    return this.api.get<{ readonly items: readonly AdminCategory[] }>(STUDY_SERVER_APIS.API_117);
  }
}
