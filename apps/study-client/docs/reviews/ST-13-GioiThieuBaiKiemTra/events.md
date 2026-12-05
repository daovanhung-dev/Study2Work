# ST-13 — Review Events

Đối chiếu event DD với route, page, service và API source. Không chạy test theo workflow review; kết luận runtime/deployment được ghi riêng.

## Liên kết đã kiểm tra

- **Đã nối trong source:** route [ST-13](../../../src/app/features/student/student.route.ts#L158) khai báo API IDs 28/29; [ST13QuizService](../../../src/app/features/student/ST13/data-access/st13-quiz.service.ts#L9) gọi GET #28 khi tải và POST #29 sau thao tác Start. [StudentApiService](../../../src/app/core/http/student-api.service.ts#L62) gắn Bearer token; descriptor nằm tại [API constants](../../../src/app/core/constant/api.constants.ts#L51).
- **Server source có route:** [API #28](../../../../study-server/app/api/v1.py#L1088) và [API #29](../../../../study-server/app/api/v1.py#L1119) được đăng ký trong Study Server. Sau khi nhận attempt ID, ST-13 điều hướng theo route có `quizId`/`attemptId` ([page](../../../src/app/features/student/ST13/pages/st13-page.ts#L123), [ST-14 route](../../../src/app/features/student/student.route.ts#L93)). ST-14 service đọc quiz #28 và lưu đáp án bằng #30; hiện không tạo attempt thêm ([service](../../../src/app/features/student/ST14/data-access/st14-attempt.service.ts#L9)).
- **Runtime NOT VERIFIED:** việc có route/module/service trong source không xác nhận browser, deployment, auth thực tế hoặc live database. Chỉ đọc test source; không chạy test.

## Chưa đủ bằng chứng

- **CHƯA ĐỦ BẰNG CHỨNG** — Thiết kế ST-13/F05/ST-14 chưa thống nhất screen owner và thứ tự gọi #29. Code hiện gọi #29 tại ST-13 nhưng đây chưa phải quyết định owner đã duyệt ([DD discrepancy](../../dd_screens/ST-13-GioiThieuBaiKiemTra/00-overview.md#L16), [current caller status](../../dd_screens/ST-13-GioiThieuBaiKiemTra/04-api-integration.md#L32)).
- **CHƯA ĐỦ BẰNG CHỨNG** — Khi #29 trả 409 hoặc kết quả tạo attempt không đọc được, trang khóa Start để tránh POST lặp; API không trả ID attempt đang chạy nên chưa có đường tiếp tục sau reload. Resume/idempotency/recovery vẫn là quyết định mở ([current caller status](../../dd_screens/ST-13-GioiThieuBaiKiemTra/04-api-integration.md#L12)).
