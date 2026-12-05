# SH-05 — Review events, API và route

## Tóm tắt

- Mục tiêu/phạm vi: trace SH-05 từ ST-02/ST-03 qua API #04, xử lý 401/403, R-X01 và route `/forbidden`.
- Kết quả: Không còn finding chưa xử lý trong phạm vi đã rà soát.
- Kiểm tra: đã đọc client/server test source liên quan; không chạy test.

## Trạng thái tiêu chí

- Tuân thủ quy tắc: Không ghi nhận vấn đề chưa xử lý.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review.
- Mã sạch và dễ bảo trì: Không thấy vấn đề độc lập cần báo cáo trong phạm vi đã review.
- Bảo mật: Không ghi nhận vấn đề chưa xử lý trong phạm vi đã rà soát.

## Liên kết đã kiểm tra

- `/forbidden` được đăng ký trong Shared routes; Student parent route nạp ST-02 `/student/profile` và ST-03 `/student/profile/edit`, và cả hai page nạp profile khi khởi tạo ([SH-05 route](../../../src/app/features/shared/shared.route.ts#L18), [Student route](../../../src/app/features/student/student.route.ts#L43), [ST-02](../../../src/app/features/student/ST02/pages/st02-page.ts#L52), [ST-03](../../../src/app/features/student/ST03/pages/st03-page.ts#L74)).
- Client chỉ áp dụng refresh sau 401 cho đúng GET API #04, retry request đó một lần; 403 không refresh, sau đó error handler chuyển lỗi #04 đã chuẩn hóa sang SH-05 ([StudentApiService](../../../src/app/core/http/student-api.service.ts#L27), [error handoff](../../../src/app/core/http/student-api.service.ts#L40)).
- Server #04 yêu cầu role STUDENT; lỗi role trả 403 `DESIGN_ACCESS_DENIED` ([route #04](../../../../study-server/app/api/v1.py#L718), [role check](../../../../study-server/app/utils/auth.py#L100), [API #04 view](../../../../study-server/app/modules/student/api_04_users_me/view.py#L40)). Test source có nhánh role mismatch và không được chạy ([server test](../../../../study-server/tests/modules/student/api_04_users_me/test_users_me.py#L192)).
- API #04 được client catalog là `WIRED` ([descriptor](../../../src/app/core/constant/api.constants.ts#L22)) và được mô tả tại [API #4](../../list_endpoint.md#L18). R-X01 được client đánh dấu `SOURCE_ONLY` ([descriptor](../../../src/app/core/constant/api.constants.ts#L219)); route server `/auth/refresh` có trong source ([route](../../../../study-server/app/api/v1.py#L499)). Study OpenAPI contract là `NOT_FOUND` ([contract registry](../../../../../.agents/project/contracts.md#L11)); API #04 DD vẫn là `Draft — Needs Confirmation` ([API #04 DD](../../../../study-server/docs/dd/04_users_me/02_Overview.md#L24)), không dùng làm contract đã duyệt.
- Source test phía client bao phủ refresh/retry 401, no-refresh 403 và terminal 401; chỉ đọc source, không chạy ([StudentApiService spec](../../../src/app/core/http/student-api.service.spec.ts#L32)). Browser, API/DB live và deployment: `NOT VERIFIED`.

## Giới hạn

- Đây là path review hiện trạng, không phải diff review.
- Không tự chọn fallback public route hoặc chính sách recovery khác khi Product chưa chốt.
