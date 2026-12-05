# SH-05 — Review events, API và route

## Tóm tắt

- Mục tiêu/phạm vi: trace SH-05 từ ST-02/ST-03 qua API #04, xử lý 401/403, R-X01 và route `/forbidden`.
- Kết quả: xác nhận một lỗi ở recovery action sau 403.
- Kiểm tra: đã đọc client/server test source liên quan; không chạy test.

## Trạng thái tiêu chí

- Tuân thủ quy tắc: Có vấn đề.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review.
- Mã sạch và dễ bảo trì: Không thấy vấn đề độc lập cần báo cáo trong phạm vi đã review.
- Bảo mật: Có vấn đề — đích quay lại 403 không được kiểm tra theo allowlist và có thể là route vừa bị từ chối.

## Phát hiện

| STT | Events | Mô tả bug |
|---|---|---|
| 1 | SH05-EV-05 — Quay lại route an toàn sau 403 | BUG ĐÃ XÁC NHẬN: Khi GET API #04 trả 403 trên ST-02 hoặc ST-03, StudentApiService lấy nguyên Router URL hiện tại làm sh05ReturnTo rồi điều hướng tới `/forbidden` ([handoff](../../../src/app/core/http/student-api.service.ts#L46), [ST-02/ST-03 gọi API #04](../../../src/app/features/student/ST02/pages/st02-page.ts#L52), [ST-03](../../../src/app/features/student/ST03/pages/st03-page.ts#L74), [route mapping](../../../src/app/features/student/student.route.ts#L43)). SH05Page chỉ loại URL sai dạng, không loại route vừa bị từ chối ([kiểm tra đích](../../../src/app/features/shared/SH05/pages/sh05-page.ts#L41)); link “Quay lại” luôn dùng đích đó cho cả 401/403 ([action](../../../src/app/features/shared/SH05/pages/sh05-page.html#L16)). 403 không kết thúc local session ([status handling](../../../src/app/core/http/student-api.service.ts#L38); test source cũng giữ session authenticated sau 403: [spec](../../../src/app/core/http/student-api.service.spec.ts#L67)). Vì vậy, bấm link sẽ quay lại màn hình gọi API #04 bằng cùng session và có thể lặp 403, nên recovery action không đưa người dùng tới route an toàn. Điều này trái điều kiện EV-05: route phải allowlisted và không được yêu cầu cùng quyền vừa bị từ chối ([DD EV-05](../../dd_screens/SH-05-KhongDuQuyenSessionHetHan/02-events.md#L64), [navigation rule](../../dd_screens/SH-05-KhongDuQuyenSessionHetHan/06-navigation.md#L70), [shared return rule](../../list_screen.md#L482)). Fallback cho 403 chưa được Product chốt; khi không có đích đã duyệt, DD yêu cầu giữ SH-05 thay vì tự chọn route ([EV-05](../../dd_screens/SH-05-KhongDuQuyenSessionHetHan/02-events.md#L68)). Test source hiện chỉ assert trường hợp `sh05ReturnTo: '/'`, không kiểm tra profile route ([test source](../../../src/app/core/http/student-api.service.spec.ts#L57)); test chưa được chạy.  **ĐÃ FIX (2026-12-05):** Return target chỉ nhận `/` hoặc `/courses`, bỏ query/fragment; đường dẫn bị từ chối như `/student/profile` không còn được truyền/hiển thị, nên SH-05 giữ nguyên khi không có đích đã duyệt. Specs bao phủ đích an toàn, route bị từ chối và target không có. [Helper](../../../src/app/core/auth/authorization-error.ts) · [handoff](../../../src/app/core/http/student-api.service.ts) · [page/spec](../../../src/app/features/shared/SH05/pages/sh05-page.spec.ts). |

## Liên kết đã kiểm tra

- `/forbidden` được đăng ký trong Shared routes; Student parent route nạp ST-02 `/student/profile` và ST-03 `/student/profile/edit`, và cả hai page nạp profile khi khởi tạo ([SH-05 route](../../../src/app/features/shared/shared.route.ts#L18), [Student route](../../../src/app/features/student/student.route.ts#L43), [ST-02](../../../src/app/features/student/ST02/pages/st02-page.ts#L52), [ST-03](../../../src/app/features/student/ST03/pages/st03-page.ts#L74)).
- Client chỉ áp dụng refresh sau 401 cho đúng GET API #04, retry request đó một lần; 403 không refresh, sau đó error handler chuyển lỗi #04 đã chuẩn hóa sang SH-05 ([StudentApiService](../../../src/app/core/http/student-api.service.ts#L27), [error handoff](../../../src/app/core/http/student-api.service.ts#L40)).
- Server #04 yêu cầu role STUDENT; lỗi role trả 403 `DESIGN_ACCESS_DENIED` ([route #04](../../../../study-server/app/api/v1.py#L718), [role check](../../../../study-server/app/utils/auth.py#L100), [API #04 view](../../../../study-server/app/modules/student/api_04_users_me/view.py#L40)). Test source có nhánh role mismatch và không được chạy ([server test](../../../../study-server/tests/modules/student/api_04_users_me/test_users_me.py#L192)).
- API #04 được client catalog là `WIRED` ([descriptor](../../../src/app/core/constant/api.constants.ts#L22)) và được mô tả tại [API #4](../../list_endpoint.md#L18). R-X01 được client đánh dấu `SOURCE_ONLY` ([descriptor](../../../src/app/core/constant/api.constants.ts#L219)); route server `/auth/refresh` có trong source ([route](../../../../study-server/app/api/v1.py#L499)). Study OpenAPI contract là `NOT_FOUND` ([contract registry](../../../../../.agents/project/contracts.md#L11)); API #04 DD vẫn là `Draft — Needs Confirmation` ([API #04 DD](../../../../study-server/docs/dd/04_users_me/02_Overview.md#L24)), không dùng làm contract đã duyệt.
- Source test phía client bao phủ refresh/retry 401, no-refresh 403 và terminal 401; chỉ đọc source, không chạy ([StudentApiService spec](../../../src/app/core/http/student-api.service.spec.ts#L32)). Browser, API/DB live và deployment: `NOT VERIFIED`.

## Giới hạn

- Đây là path review hiện trạng, không phải diff review.
- Không tự chọn fallback public route hoặc chính sách recovery khác khi Product chưa chốt.
