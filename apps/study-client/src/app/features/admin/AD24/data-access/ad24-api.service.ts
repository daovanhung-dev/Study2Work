import { HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { AD24Filters } from '../models/ad24-report.model';

@Injectable({ providedIn: 'root' })
export class AD24ApiService {
  private readonly adminApi = inject(AdminApiService);

  getReport(filters: AD24Filters): Observable<ApiEnvelope<unknown>> {
    let params = new HttpParams().set('from', filters.from).set('to', filters.to);
    if (filters.segment) params = params.set('segment', filters.segment);
    return this.adminApi.get<unknown>(STUDY_SERVER_APIS.API_102, { params });
  }
}
