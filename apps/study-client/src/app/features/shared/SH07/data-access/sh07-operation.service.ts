import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import { MentorSessionService } from '../../../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../../../core/auth/student-session.service';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import { MentorApiService } from '../../../../core/http/mentor-api.service';
import { StudentApiService } from '../../../../core/http/student-api.service';

export type SH07OriginRole = 'student' | 'mentor' | 'admin';

export class SH07AuthenticationRequiredError extends Error {
  constructor() {
    super('LOGIN_REQUIRED');
    this.name = 'SH07AuthenticationRequiredError';
  }
}

export class SH07SessionContextRequiredError extends Error {
  constructor() {
    super('SESSION_CONTEXT_REQUIRED');
    this.name = 'SH07SessionContextRequiredError';
  }
}

@Injectable({ providedIn: 'root' })
export class SH07OperationService {
  private readonly studentSession = inject(StudentSessionService);
  private readonly mentorSession = inject(MentorSessionService);
  private readonly adminSession = inject(AdminSessionService);
  private readonly studentApi = inject(StudentApiService);
  private readonly mentorApi = inject(MentorApiService);
  private readonly adminApi = inject(AdminApiService);

  getOperation(
    operationId: string,
    originRole: SH07OriginRole | null = null,
  ): Observable<ApiEnvelope<unknown>> {
    const options = { pathParams: { operation_id: operationId } };
    const api = STUDY_SERVER_APIS.API_018;
    const isAuthenticated: Record<SH07OriginRole, boolean> = {
      student: this.studentSession.isAuthenticated(),
      mentor: this.mentorSession.isAuthenticated(),
      admin: this.adminSession.isAuthenticated(),
    };

    if (originRole) {
      if (!isAuthenticated[originRole]) {
        return throwError(() => new SH07AuthenticationRequiredError());
      }
      return this.requestForRole(originRole, api, options);
    }

    const activeRoles = (Object.keys(isAuthenticated) as SH07OriginRole[])
      .filter((role) => isAuthenticated[role]);
    if (activeRoles.length > 1) {
      return throwError(() => new SH07SessionContextRequiredError());
    }
    if (activeRoles.length === 0) {
      return throwError(() => new SH07AuthenticationRequiredError());
    }
    return this.requestForRole(activeRoles[0], api, options);
  }

  private requestForRole(
    role: SH07OriginRole,
    api: typeof STUDY_SERVER_APIS.API_018,
    options: { pathParams: { operation_id: string } },
  ): Observable<ApiEnvelope<unknown>> {
    switch (role) {
      case 'student': return this.studentApi.request(api, options);
      case 'mentor': return this.mentorApi.request(api, options);
      case 'admin': return this.adminApi.get(api, options);
    }
  }
}
