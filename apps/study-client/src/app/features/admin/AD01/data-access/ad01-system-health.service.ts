import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

@Injectable({ providedIn: 'root' })
export class AD01SystemHealthService {
  private readonly adminApi = inject(AdminApiService);

  /** Đọc API #122; mọi kiểm tra dependency phía server đều chỉ đọc. */
  getSystemHealth(): Observable<ApiEnvelope<unknown>> {
    return this.adminApi.get<unknown>(STUDY_SERVER_APIS.API_122);
  }
}
