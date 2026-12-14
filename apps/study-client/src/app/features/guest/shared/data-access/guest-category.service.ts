import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { StudyApiService } from '../../../../core/http/study-api.service';
import type { GuestCategoryPage } from '../models/guest-course.models';

@Injectable({ providedIn: 'root' })
export class GuestCategoryService {
  private readonly api = inject(StudyApiService);

  getCategories(): Observable<ApiEnvelope<GuestCategoryPage>> {
    return this.api.request<GuestCategoryPage>(STUDY_SERVER_APIS.API_005);
  }
}
