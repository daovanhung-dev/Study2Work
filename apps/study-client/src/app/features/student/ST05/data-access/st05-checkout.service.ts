import { Injectable, inject } from '@angular/core';
import { StudentApiService } from '../../../../core/http/student-api.service';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type {
  StudentOrder,
  StudentPaymentProvider,
} from '../../shared/models/student-checkout.models';

@Injectable({ providedIn: 'root' })
export class ST05CheckoutService {
  private readonly api = inject(StudentApiService);
  providers() {
    return this.api.request<{ providers: StudentPaymentProvider[] }>(STUDY_SERVER_APIS.API_108);
  }
  createOrder(courseId: number) {
    return this.api.request<StudentOrder>(STUDY_SERVER_APIS.API_016, {
      body: { course_id: courseId, payment_provider: 'LOCAL_TEST' },
    });
  }
}
