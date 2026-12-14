import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminDeletedResource, AdminUserProfile, AdminUserStatusRequest } from '../../admin-api.models';

@Injectable({ providedIn: 'root' })
export class AD05ApiService {
  private readonly api = inject(AdminApiService);

  getUser(userId: string) {
    return this.api.get<AdminUserProfile>(STUDY_SERVER_APIS.API_069, {
      pathParams: { user_id: userId },
    });
  }

  updateUserStatus(userId: string, body: AdminUserStatusRequest) {
    return this.api.patch<AdminUserProfile>(STUDY_SERVER_APIS.API_071, {
      pathParams: { user_id: userId },
      body,
    });
  }

  deleteUser(userId: string) {
    return this.api.delete<AdminDeletedResource>(STUDY_SERVER_APIS.API_072, {
      pathParams: { user_id: userId },
    });
  }
}
