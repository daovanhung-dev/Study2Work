import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

@Injectable({ providedIn: 'root' })
export class AD01ActivityService {
  private readonly adminApi = inject(AdminApiService);

  /** Đọc status audit đã có từ API #106; GET này không phát sinh ghi dữ liệu. */
  getRecent(): Observable<ApiEnvelope<unknown>> {
    return this.adminApi.get<unknown>(STUDY_SERVER_APIS.API_106);
  }
}
