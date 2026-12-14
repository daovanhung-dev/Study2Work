import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminDiscussion, AdminPage } from '../../admin-api.models';
import { adminQueryParams } from '../../admin-query-params';
import { isAD22ReportedDiscussionsEnvelope } from '../models/ad22-reported-discussions.models';

@Injectable({ providedIn: 'root' })
export class AD22ApiService {
  private readonly api = inject(AdminApiService);

  getReportedDiscussions(query: { reason?: string; severity?: string; q?: string; page?: number } = {}) {
    return this.api
      .get<AdminPage<AdminDiscussion>>(STUDY_SERVER_APIS.API_097, {
        params: adminQueryParams(query),
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD22ReportedDiscussionsEnvelope(candidate, query.page ?? 1)) {
            throw new Error('API #97 returned an invalid reported-discussion page.');
          }
          return response;
        }),
      );
  }
}
