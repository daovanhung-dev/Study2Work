import { Injectable, inject } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { StudentApiService } from '../../../../core/http/student-api.service';
import type {
  StudentQuiz,
  StudentQuizAttempt,
  StudentAttemptHistoryItem,
  StudentPage,
} from '../../shared/models/student-api.models';

@Injectable({ providedIn: 'root' })
export class ST13QuizService {
  private readonly api = inject(StudentApiService);
  history(quizId: string, page = 1) {
    return this.api.request<StudentPage<StudentAttemptHistoryItem>>(STUDY_SERVER_APIS.API_110, {
      pathParams: { quiz_id: quizId },
      params: new HttpParams().set('page', page),
    });
  }
  quiz(quizId: string) {
    return this.api.request<StudentQuiz>(STUDY_SERVER_APIS.API_028, {
      pathParams: { quiz_id: quizId },
    });
  }
  start(quizId: string) {
    return this.api.request<StudentQuizAttempt>(STUDY_SERVER_APIS.API_029, {
      pathParams: { quiz_id: quizId },
    });
  }
}
