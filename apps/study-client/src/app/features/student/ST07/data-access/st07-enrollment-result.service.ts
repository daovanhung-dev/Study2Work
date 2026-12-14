import { Injectable, inject } from '@angular/core';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type { StudentEnrollment } from '../../shared/models/student-enrollment.models';

@Injectable({ providedIn: 'root' })
export class ST07EnrollmentResultService {
  private readonly api = inject(StudentApiService);

  enrollment(courseId: string) {
    return this.api.request<StudentEnrollment>(STUDY_SERVER_APIS.API_015, {
      pathParams: { course_id: courseId },
    });
  }
}
