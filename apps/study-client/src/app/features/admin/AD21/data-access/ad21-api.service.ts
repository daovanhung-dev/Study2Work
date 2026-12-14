import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AdminDeletedResource, AdminNotification } from '../../admin-api.models';
import {
  isAD21DeleteEnvelope,
  isAD21NotificationEnvelope,
} from '../models/ad21-notification.models';

export interface UpdateAdminNotificationBody {
  readonly title: string;
  readonly content: string;
}

@Injectable({ providedIn: 'root' })
export class AD21ApiService {
  private readonly api = inject(AdminApiService);

  getStatus(notificationId: string) {
    return this.api
      .get<AdminNotification>(STUDY_SERVER_APIS.API_096, {
        pathParams: { notification_id: notificationId },
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD21NotificationEnvelope(candidate, notificationId)) {
            throw new Error('API #96 returned a notification that does not match the route.');
          }
          return response;
        }),
      );
  }

  updateNotification(notificationId: string, body: UpdateAdminNotificationBody) {
    return this.api
      .put<AdminNotification>(STUDY_SERVER_APIS.API_094, {
        pathParams: { notification_id: notificationId },
        body,
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD21NotificationEnvelope(candidate, notificationId, 'DESIGN_RESOURCE_UPDATED')) {
            throw new Error('API #94 returned a notification that does not match the route.');
          }
          return response;
        }),
      );
  }

  deleteNotification(notificationId: string) {
    return this.api
      .delete<AdminDeletedResource>(STUDY_SERVER_APIS.API_095, {
        pathParams: { notification_id: notificationId },
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD21DeleteEnvelope(candidate, notificationId)) {
            throw new Error('API #95 returned a delete result that does not match the route.');
          }
          return response;
        }),
      );
  }
}
