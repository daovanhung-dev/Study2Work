import { Injectable, inject } from '@angular/core';
import { finalize, shareReplay, type Observable } from 'rxjs';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { StudentSessionService } from '../../../../core/auth/student-session.service';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type { StudentProfile } from '../../shared/models/student-api.models';

@Injectable({ providedIn: 'root' })
export class ST02ProfileService {
  private readonly api = inject(StudentApiService);

  private readonly session = inject(StudentSessionService);
  private inFlight?: Observable<ApiEnvelope<StudentProfile>>;
  private ownerKey = '';

  profile() {
    const identity = this.session.profile();
    const key = identity ? identity.email + ':' + identity.role : '';
    if (this.inFlight && this.ownerKey === key) return this.inFlight;
    // Chỉ gộp request đang chờ; không lưu profile đã hoàn tất hoặc bịa TTL.
    const request: Observable<ApiEnvelope<StudentProfile>> = this.api
      .request<StudentProfile>(STUDY_SERVER_APIS.API_004)
      .pipe(
        finalize(() => {
          if (this.inFlight === request) this.inFlight = undefined;
        }),
        shareReplay({ bufferSize: 1, refCount: true }),
      );
    this.ownerKey = key;
    this.inFlight = request;
    return request;
  }
}
