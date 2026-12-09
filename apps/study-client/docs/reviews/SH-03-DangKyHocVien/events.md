# SH-03 — Review events, API và route

## Tóm tắt

- Phạm vi: audit đường đi hiện tại từ SH-03 qua API #01, handoff SH-04/API #02 và liên kết SH-02.
- Kết quả: không có lỗi event/API/route được xác nhận trong phạm vi source đã đọc.
- Kiểm tra: đã đọc client/server source và test source liên quan; không chạy test, build, linter hoặc scanner.

## Trạng thái tiêu chí

- Tuân thủ quy tắc: Không thấy vấn đề trong phạm vi đã review.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review; SH-03 gọi qua `SH03RegistrationService` và `StudyApiService`.
- Mã sạch và dễ bảo trì: Không thấy vấn đề cần xử lý trong phạm vi đã review.
- Bảo mật: Không thấy lỗi đã xác nhận trong luồng đã đọc; source không đưa password vào handoff/URL. Runtime triển khai và provider thật chưa được xác minh.

## Phát hiện

| STT | Events | Mô tả bug |
|---:|---|---|

Không có vấn đề cần xử lý trong phạm vi đã review.

## Liên kết đã kiểm tra

- **Route SH-03:** `/register` được khai báo trong [shared routes](../../../src/app/features/shared/shared.route.ts); [root routes](../../../src/app/app.routes.ts) nạp nhóm Shared.
- **API #01:** [SH03RegistrationService](../../../src/app/features/shared/SH03/data-access/sh03-registration.service.ts) dùng [StudyApiService](../../../src/app/core/http/study-api.service.ts) và descriptor `API_001` trong [API constants](../../../src/app/core/constant/api.constants.ts). [Study Server route](../../../../study-server/app/api/v1.py) khai báo `POST /api/v1/auth/register` với status 201; [view API #01](../../../../study-server/app/modules/guest/api_01_auth_register/view.py) xử lý yêu cầu. [Catalog API](../../../../../docs/lists/list_api.md) ghi các trường email, password, full_name. SH-03 chỉ coi phản hồi là thành công khi status, business code và dữ liệu nhận diện hợp lệ.
- **SH-03 → SH-04 → API #02:** Sau phản hồi tạo tài khoản hợp lệ, SH-03 xóa password khỏi form; chỉ khi người dùng chọn tiếp tục thì [component SH-03](../../../src/app/features/shared/SH03/pages/sh03-page.ts) đặt user ID/email vào handoff dùng một lần và điều hướng tới `/register/verification`. API #02 `UNWIRED` trực tiếp ở SH-03; theo luồng DD, [SH-04](../../../src/app/features/shared/SH04/pages/sh04-page.ts) chỉ gọi [service API #02](../../../src/app/features/shared/SH04/data-access/sh04-verification.service.ts) sau thao tác riêng của người dùng. [Study Server route](../../../../study-server/app/api/v1.py) khai báo API #02 với status 202; [view API #02](../../../../study-server/app/modules/guest/api_02_auth_verify_email_send/view.py) gọi provider. [Provider mặc định](../../../../study-server/app/service/email/provider.py) là bộ gửi thử nghiệm, không gửi email thật; [template SH-04](../../../src/app/features/shared/SH04/pages/sh04-page.html) nói rõ giới hạn này.
- **Liên kết SH-02:** `/login` được khai báo trong shared route và link đăng nhập của SH-03 trỏ đến route này; không truyền dữ liệu form qua URL.
- **Khi chạy:** Các liên kết trên xác nhận wiring trong source cục bộ. Trạng thái triển khai, database đang dùng, cấu hình bộ gửi email thật và điều hướng trên trình duyệt hiện tại là `NOT VERIFIED`.
- **OpenAPI Study:** tài liệu canonical hiện `NOT_FOUND`; [README](../../../../../contracts/openapi/study/README.md) là placeholder, nên đối chiếu API dựa trên route/source, catalog và DD còn tồn tại.
- Các event SH-03 được đối chiếu với [DD Events](../../dd_screens/SH-03-DangKyHocVien/02-events.md) và [DD API Integration](../../dd_screens/SH-03-DangKyHocVien/04-api-integration.md).

## Điểm còn mở — CHƯA ĐỦ BẰNG CHỨNG

- CHƯA ĐỦ BẰNG CHỨNG — [Câu hỏi API #01](../../../../study-server/docs/dd/01_auth_register/OPEN_QUESTIONS.md) chưa chốt password policy, trạng thái tài khoản và chủ sở hữu/điều kiện gọi API #02. Không suy diễn các điểm này thành lỗi triển khai.
- CHƯA ĐỦ BẰNG CHỨNG — [Câu hỏi API #02](../../../../study-server/docs/dd/02_auth_verify_email_send/OPEN_QUESTIONS.md) chưa chốt bộ gửi thật, xác minh toàn luồng, ranh giới tin cậy và chính sách chống lạm dụng/thử lại. Source hiện tại chứng minh provider mặc định chỉ là bộ gửi thử nghiệm, không chứng minh cấu hình môi trường thật.
- CHƯA ĐỦ BẰNG CHỨNG — [Danh mục màn hình](../../list_screen.md) ghi ngày 2026-11-17 mô tả không có handoff, trong khi [overview DD SH-03](../../dd_screens/SH-03-DangKyHocVien/00-overview.md), phần bổ sung event và source hiện tại mô tả handoff một lần trong bộ nhớ. Giữ đây là `DISCREPANCY`; chưa có căn cứ để coi khác biệt tài liệu cũ là lỗi code.

## Test source đã đọc

- Client: [route integration spec](../../../src/app/app.routes.spec.ts), [SH-03 spec](../../../src/app/features/shared/SH03/pages/sh03-page.spec.ts) và [SH-04 spec](../../../src/app/features/shared/SH04/pages/sh04-page.spec.ts).
- Server: [API #01 tests](../../../../study-server/tests/modules/guest/api_01_auth_register/test_register.py) và [API #02 tests](../../../../study-server/tests/modules/guest/api_02_auth_verify_email_send/test_verify_email_send.py). Đây chỉ là test source đã đọc; chưa chạy trong review.

