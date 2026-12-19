import { HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { MentorApiService } from '../../../../core/http/mentor-api.service';
import type { ME11DiscussionPage } from '../models/me11-discussion.model';

@Injectable({ providedIn: 'root' })
export class ME11DiscussionsService {
  private readonly api = inject(MentorApiService);

  list(courseId: string, page: number) {
    let params = new HttpParams().set('page', page);
    if (courseId) params = params.set('course_id', courseId);
    return this.api.request<ME11DiscussionPage>(STUDY_SERVER_APIS.API_039, { params });
  }

  reply(discussionId: string, content: string) {
    return this.api.request<ME11DiscussionPage>(STUDY_SERVER_APIS.API_041, {
      pathParams: { discussion_id: discussionId },
      body: { content },
    });
  }
}
