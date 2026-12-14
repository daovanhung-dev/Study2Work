import { Injectable, inject } from '@angular/core';
import type { AD01DateRange } from '../models/ad01-report.model';
import { AD02ApiService } from '../../AD02/data-access/ad02-api.service';
import { AD06ApiService } from '../../AD06/data-access/ad06-api.service';
import { AD24ApiService } from '../../AD24/data-access/ad24-api.service';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminLearningProgress } from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD01InsightsService {
  private readonly users = inject(AD02ApiService);
  private readonly courses = inject(AD06ApiService);
  private readonly reports = inject(AD24ApiService);
  private readonly adminApi = inject(AdminApiService);

  getLearnerAccounts() {
    return this.users.getUsers({ role: 'STUDENT', page: 1 });
  }

  getCourses() {
    return this.courses.getCourses({ page: 1 });
  }

  getLearningSummary(range: AD01DateRange) {
    return this.reports.getReport({ ...range, segment: 'learning' });
  }

  getLearningProgress() {
    return this.adminApi.get<AdminLearningProgress>(STUDY_SERVER_APIS.API_115);
  }
}
