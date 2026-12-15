import { HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type {
  StudentAchievement,
  StudentCourseSummary,
  StudentPage,
} from '../../shared/models/student-api.models';

@Injectable({ providedIn: 'root' })
export class ST20ProgressService {
  private readonly api = inject(StudentApiService);

  aggregateProgress() {
    return this.api.request<unknown>(STUDY_SERVER_APIS.API_021, {
      params: new HttpParams().set('aggregate', 'true'),
    });
  }

  activeCourses(page: number) {
    const params = new HttpParams().set('page', page).set('status', 'ACTIVE');
    return this.api.request<StudentPage<StudentCourseSummary>>(STUDY_SERVER_APIS.API_020, {
      params,
    });
  }

  achievements() {
    return this.api.request<StudentPage<StudentAchievement>>(STUDY_SERVER_APIS.API_038);
  }
}
