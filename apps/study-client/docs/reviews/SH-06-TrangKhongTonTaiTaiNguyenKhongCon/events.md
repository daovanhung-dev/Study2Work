# SH-06 — Rà soát event, API và route

Phạm vi: truy vết route fallback và API #08 404 handoff qua source hiện tại. Đây là source audit; không chạy test hoặc kiểm tra deployment.

## Findings

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | AC-05 / nhánh 403 của course detail | **CHƯA ĐỦ BẰNG CHỨNG** — AC-05 guest diagram có nhánh 404/403, còn API catalog #08 khai báo 404/500 và current API #08 route/module không có nhánh 403. API DD #08 vẫn Draft. Chưa có bằng chứng cho thấy 403 thuộc API #08 hoặc phải mở SH-06; nếu một guard khác thực sự trả 403, DD hiện hướng về access-denied SH-05. Owner AC/API cần chốt discrepancy trước khi coi đây là lỗi triển khai. [DD discrepancy](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/04-api-integration.md#L41) · [API catalog](../../../../../docs/lists/list_api.md#L115) · [API handler](../../../../../apps/study-server/app/modules/guest/api_08_courses_detail/view.py#L41) · [API DD status](../../../../../apps/study-server/docs/dd/08_courses_detail/02_Overview.md#L24) |

## Liên kết đã kiểm tra

| Luồng | Source evidence | Trạng thái |
|---|---|---|
| URL không khớp → /not-found → SH06Page | Root wildcard tạo UrlTree tới /not-found; Shared route đăng ký explicit page. Test source dùng URL có path/query riêng tư và kỳ vọng URL cuối là /not-found. [Wildcard](../../../src/app/app.routes.ts#L31) · [Shared route](../../../src/app/features/shared/shared.route.ts#L22) · [Test source](../../../src/app/app.routes.spec.ts#L87) | **SOURCE_WIRED**; test source đã đọc, chưa chạy. HTTP/static-host runtime chưa xác minh. |
| GS-03 course detail → API #08 | Shared `CourseDetailService` gọi descriptor API_008; descriptor là GET /courses/{course_id}; StudyApiService ghép base path /api/v1 và gửi request. [Caller](../../../src/app/features/shared/course-catalog/data-access/course-detail.service.ts#L13) · [Descriptor](../../../src/app/core/constant/api.constants.ts#L26) · [HTTP client](../../../src/app/core/http/study-api.service.ts#L22) | **SOURCE_WIRED**. SH-06 không tự gọi API. |
| API #08 → response | Server đăng ký GET /courses/{course_id} và gọi get_course_detail. Module trả 404 cho ID không hợp lệ hoặc không có course PUBLISHED; lỗi query/mapping trả 500. [Route](../../../../../apps/study-server/app/api/v1.py#L640) · [404/500 mapping](../../../../../apps/study-server/app/modules/guest/api_08_courses_detail/view.py#L66) · [Published filter](../../../../../apps/study-server/app/modules/guest/api_08_courses_detail/query.py#L14) · [ID validation](../../../../../apps/study-server/app/modules/guest/api_08_courses_detail/validate.py#L17) | **SOURCE_BACKED**; deployment, live DB và runtime chưa xác minh. |
| API #08 404 → /not-found | GS-03 chỉ chuyển state not-found tới /not-found bằng replaceUrl; 500 và lỗi khác giữ state error. Test source kiểm tra không lộ course ID/error body trên SH-06 và 500 ở lại service-error state. [Handoff](../../../src/app/features/guest/GS03/pages/gs03-page.ts#L84) · [404/500 tests](../../../src/app/features/guest/GS03/pages/gs03-page.spec.ts#L274) | **SOURCE_WIRED**; test source đã đọc, chưa chạy. |
| SH-06 actions → /courses và / | Hai RouterLink trỏ tới route nội bộ; /courses thuộc Guest route group, / thuộc Shared home. [SH-06 template](../../../src/app/features/shared/SH06/pages/sh06-page.html#L22) · [Root routes](../../../src/app/app.routes.ts#L4) | **SOURCE_WIRED**; browser navigation chưa xác minh. |

## Contract và trạng thái

- Catalog #08 ghi public GET, ApiEnvelope<Page<Course>>, HTTP 200/404/500. API #08 DD ghi Draft — Needs Confirmation; inventory SH-06 ghi #08 là D còn API index ghi #008 là R. Giữ riêng trạng thái contract, DD, source và deployment. [Catalog](../../../../../docs/lists/list_api.md#L115) · [API DD](../../../../../apps/study-server/docs/dd/08_courses_detail/02_Overview.md#L24) · [SH-06 discrepancy](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/04-api-integration.md#L41)
- Relevant frontend/server test files đã được đọc nhưng không chạy. Không có xác minh browser, live API, static host, deployment hoặc live DB.
