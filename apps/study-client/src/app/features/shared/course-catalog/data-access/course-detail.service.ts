import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { StudyApiService } from '../../../../core/http/study-api.service';

@Injectable({ providedIn: 'root' })
export class CourseDetailService {
  private readonly api = inject(StudyApiService);

  getCourse<T = unknown>(courseId: string): Observable<ApiEnvelope<T>> {
    return this.api.request<T>(STUDY_SERVER_APIS.API_008, {
      pathParams: { course_id: courseId },
    });
  }
}
