import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AdminCourseReview,
  AdminCourseReviewDecision,
  AdminCourseReviewDecisionRequest,
  AdminPage,
} from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD07ApiService {
  private readonly api = inject(AdminApiService);

  getCourse(courseId: string) {
    return this.api.get<AdminPage<AdminCourseReview>>(STUDY_SERVER_APIS.API_119, {
      pathParams: { course_id: courseId },
    });
  }

  decideCourse(courseId: string, body: AdminCourseReviewDecisionRequest) {
    return this.api.patch<AdminCourseReviewDecision>(STUDY_SERVER_APIS.API_120, {
      pathParams: { course_id: courseId },
      body,
    });
  }
}
