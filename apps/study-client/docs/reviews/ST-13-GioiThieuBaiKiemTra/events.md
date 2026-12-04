# ST-13 — Review Events

Đối chiếu event DD với route, page, service và API source. Không chạy test theo workflow review; kết luận runtime/deployment được ghi riêng.

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | ST13-EV-01 — Tải quiz; ST13-EV-02 — Bắt đầu làm bài | **BUG ĐÃ XÁC NHẬN** — AC-16 yêu cầu Student có quyền làm quiz và quiz đang mở ([AC-16](../../../../study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md#L133)). API #28 hiện chỉ xác thực role Student rồi truy vấn quiz theo ID; query có lấy `q.status` nhưng handler vẫn trả câu hỏi mà không kiểm tra status hoặc quyền ghi danh ([validate #28](../../../../study-server/app/modules/student/api_28_quizzes_detail/validate.py#L25), [view #28](../../../../study-server/app/modules/student/api_28_quizzes_detail/view.py#L75), [query #28](../../../../study-server/app/modules/student/api_28_quizzes_detail/query.py#L3)). API #29 cũng chỉ kiểm tra quiz tồn tại và attempt đang chạy rồi tạo attempt; query lấy `q.status` nhưng handler không dùng nó và không có kiểm tra quyền khóa học ([view #29](../../../../study-server/app/modules/student/api_29_quizzes_attempts/view.py#L94), [query #29](../../../../study-server/app/modules/student/api_29_quizzes_attempts/query.py#L3)). Vì vậy Student biết `quiz_id` có thể tải câu hỏi hoặc tạo attempt mà không qua gate quyền/mở quiz theo AC-16. Bổ sung kiểm tra eligibility/open ở server trước khi trả câu hỏi hoặc ghi attempt; predicate cụ thể vẫn phải được API/product owner chốt, không suy ra từ `status` hiện có. |

## Liên kết đã kiểm tra

- **Đã nối trong source:** route [ST-13](../../../src/app/features/student/student.route.ts#L158) khai báo API IDs 28/29; [ST13QuizService](../../../src/app/features/student/ST13/data-access/st13-quiz.service.ts#L9) gọi GET #28 khi tải và POST #29 sau thao tác Start. [StudentApiService](../../../src/app/core/http/student-api.service.ts#L62) gắn Bearer token; descriptor nằm tại [API constants](../../../src/app/core/constant/api.constants.ts#L51).
- **Server source có route:** [API #28](../../../../study-server/app/api/v1.py#L1088) và [API #29](../../../../study-server/app/api/v1.py#L1119) được đăng ký trong Study Server. Sau khi nhận attempt ID, ST-13 điều hướng theo route có `quizId`/`attemptId` ([page](../../../src/app/features/student/ST13/pages/st13-page.ts#L123), [ST-14 route](../../../src/app/features/student/student.route.ts#L93)). ST-14 service đọc quiz #28 và lưu đáp án bằng #30; hiện không tạo attempt thêm ([service](../../../src/app/features/student/ST14/data-access/st14-attempt.service.ts#L9)).
- **Runtime NOT VERIFIED:** việc có route/module/service trong source không xác nhận browser, deployment, auth thực tế hoặc live database. Chỉ đọc test source; không chạy test.

## Chưa đủ bằng chứng

- **CHƯA ĐỦ BẰNG CHỨNG** — Thiết kế ST-13/F05/ST-14 chưa thống nhất screen owner và thứ tự gọi #29. Code hiện gọi #29 tại ST-13 nhưng đây chưa phải quyết định owner đã duyệt ([DD discrepancy](../../dd_screens/ST-13-GioiThieuBaiKiemTra/00-overview.md#L16), [current caller status](../../dd_screens/ST-13-GioiThieuBaiKiemTra/04-api-integration.md#L32)).
- **CHƯA ĐỦ BẰNG CHỨNG** — Khi #29 trả 409 hoặc kết quả tạo attempt không đọc được, trang khóa Start để tránh POST lặp; API không trả ID attempt đang chạy nên chưa có đường tiếp tục sau reload. Resume/idempotency/recovery vẫn là quyết định mở ([current caller status](../../dd_screens/ST-13-GioiThieuBaiKiemTra/04-api-integration.md#L12)).
