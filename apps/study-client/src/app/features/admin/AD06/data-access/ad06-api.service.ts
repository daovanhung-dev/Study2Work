import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AdminCategory,
  AdminCourse,
  AdminCourseCreateRequest,
  AdminOperation,
  AdminPage,
  AdminUserProfile,
} from '../../admin-api.models';
import { adminQueryParams } from '../../admin-query-params';

@Injectable({ providedIn: 'root' })
export class AD06ApiService {
  private readonly api = inject(AdminApiService);

  getCourses(query: {
    status?: string;
    mentor?: string;
    category?: string;
    q?: string;
    page?: number;
  } = {}) {
    return this.api.get<AdminPage<AdminCourse>>(STUDY_SERVER_APIS.API_073, {
      params: adminQueryParams(query),
    });
  }

  getCategories() {
    return this.api.get<{ items: readonly AdminCategory[] }>(STUDY_SERVER_APIS.API_117);
  }

  requestCourseExport(filters: Readonly<Record<string, string>>) {
    return this.api.post<AdminOperation>(STUDY_SERVER_APIS.API_114, {
      params: adminQueryParams({ resource: 'courses', filters: serializeCourseExportFilters(filters) }),
    });
  }

  getOperation(operationId: string) {
    return this.api.get<AdminOperation>(STUDY_SERVER_APIS.API_018, {
      pathParams: { operation_id: operationId },
    });
  }

  getActiveMentors(page: number) {
    return this.api.get<AdminPage<AdminUserProfile>>(STUDY_SERVER_APIS.API_068, {
      params: adminQueryParams({ role: 'MENTOR', status: 'ACTIVE', page }),
    });
  }

  createCourse(body: AdminCourseCreateRequest) {
    return this.api.postWithResponse<AdminCourse>(STUDY_SERVER_APIS.API_104, { body });
  }
}

function serializeCourseExportFilters(filters: Readonly<Record<string, string>>): string {
  const entries: string[] = [];
  for (const key of ['q', 'status', 'mentor', 'category'] as const) {
    const value = filters[key];
    if (!value) continue;
    if (key === 'mentor' || key === 'category') {
      if (!isPositiveInt64(value)) {
        throw new Error(`Invalid ${key} filter for API #114.`);
      }
      // Preserve positive int64 digits without rounding through JavaScript Number.
      entries.push(`${JSON.stringify(key)}:${value}`);
    } else {
      entries.push(`${JSON.stringify(key)}:${JSON.stringify(value)}`);
    }
  }
  return `{${entries.join(',')}}`;
}

function isPositiveInt64(value: string): boolean {
  return /^[1-9][0-9]*$/.test(value)
    && value.length <= 19
    && (value.length < 19 || value <= '9223372036854775807');
}
