import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AdminCourse,
  AdminCourseStatusRequest,
  AdminDeletedResource,
  AdminPage,
} from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD09ApiService {
  private readonly api = inject(AdminApiService);

  getCourse(courseId: string) {
    return this.api.get<AdminPage<AdminCourse>>(STUDY_SERVER_APIS.API_074, {
      pathParams: { course_id: courseId },
    });
  }

  updateCourseStatus(courseId: string, body: AdminCourseStatusRequest) {
    return this.api.patch<AdminPage<AdminCourse>>(STUDY_SERVER_APIS.API_076, {
      pathParams: { course_id: courseId },
      body,
    });
  }

  deleteCourse(courseId: string) {
    return this.api.delete<AdminDeletedResource>(STUDY_SERVER_APIS.API_077, {
      pathParams: { course_id: courseId },
    });
  }
}
