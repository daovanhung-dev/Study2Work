import { Injectable, inject } from '@angular/core';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type { AD18QuizDeleteResult, AD18QuizPreview } from './ad18-api-boundary';

@Injectable({ providedIn: 'root' })
export class AD18ApiService {
  private readonly api = inject(AdminApiService);

  getQuiz(quizId: string) {
    return this.api.get<AD18QuizPreview>(STUDY_SERVER_APIS.API_112, {
      pathParams: { quiz_id: quizId },
    });
  }

  deleteQuiz(quizId: string) {
    return this.api.delete<AD18QuizDeleteResult>(STUDY_SERVER_APIS.API_090, {
      pathParams: { quiz_id: quizId },
    });
  }
}
