import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminLessonCreateRequest, AdminLessonSearchRow, AdminPage } from '../../admin-api.models';
import { adminQueryParams } from '../../admin-query-params';

@Injectable({ providedIn: 'root' })
export class AD12ApiService {
  private readonly api = inject(AdminApiService);

  getLessons(query: { course_id?: string; status?: string; type?: string; q?: string; page?: number } = {}) {
    return this.api.get<AdminPage<AdminLessonSearchRow>>(STUDY_SERVER_APIS.API_113, {
      params: adminQueryParams(query),
    });
  }

  createLesson(courseId: string, body: AdminLessonCreateRequest) {
    return this.api.post<AdminLessonSearchRow>(STUDY_SERVER_APIS.API_116, {
      pathParams: { course_id: courseId },
      body,
    });
  }
}
