import { Injectable, inject } from '@angular/core';
import { StudentApiService } from '../../../../core/http/student-api.service';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { StudentOrder, LocalPaymentResult } from '../../shared/models/student-checkout.models';

@Injectable({ providedIn: 'root' })
export class ST06PaymentService {
  private readonly api = inject(StudentApiService);
  order(orderId: string) {
    return this.api.request<StudentOrder>(STUDY_SERVER_APIS.API_109, {
      pathParams: { order_id: orderId },
    });
  }
  pay(orderId: number) {
    return this.api.request<LocalPaymentResult>(STUDY_SERVER_APIS.API_017, {
      body: { order_id: orderId, provider: 'LOCAL_TEST' },
    });
  }
}
