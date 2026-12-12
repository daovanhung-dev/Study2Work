import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AdminDeletedDiscussion,
  AdminDiscussion,
  AdminPage,
} from '../../admin-api.models';
import {
  isAD23DeletedDiscussionEnvelope,
  isAD23DiscussionEnvelope,
} from '../models/ad23-discussion.models';

export type AD23ModerationAction = 'HIDE' | 'LOCK' | 'WARN';

@Injectable({ providedIn: 'root' })
export class AD23ApiService {
  private readonly api = inject(AdminApiService);

  getDiscussion(discussionId: string) {
    return this.api
      .get<AdminPage<AdminDiscussion>>(STUDY_SERVER_APIS.API_098, {
        pathParams: { discussion_id: discussionId },
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD23DiscussionEnvelope(candidate, discussionId)) {
            throw new Error('API #98 returned a discussion that does not match the route.');
          }
          return response;
        }),
      );
  }

  moderateDiscussion(discussionId: string, action: AD23ModerationAction, reason: string) {
    return this.api
      .patch<AdminPage<AdminDiscussion>>(STUDY_SERVER_APIS.API_099, {
        pathParams: { discussion_id: discussionId },
        body: { action, reason },
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD23DiscussionEnvelope(candidate, discussionId, 'DESIGN_RESOURCE_UPDATED')) {
            throw new Error('API #99 returned a moderation result that does not match the route.');
          }
          return response.data.items[0];
        }),
      );
  }

  deleteDiscussion(discussionId: string) {
    return this.api
      .delete<AdminDeletedDiscussion>(STUDY_SERVER_APIS.API_100, {
        pathParams: { discussion_id: discussionId },
      })
      .pipe(
        map((response) => {
          const candidate: unknown = response;
          if (!isAD23DeletedDiscussionEnvelope(candidate, discussionId)) {
            throw new Error('API #100 returned a delete result that does not match the route.');
          }
          return response.data;
        }),
      );
  }
}
