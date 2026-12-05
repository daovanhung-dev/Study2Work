# ST-13 — Events (đặc tả xử lý)

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `ST-13-EV-001` | `ST13-EV-01` / ST13-EV-01 — Mở route và tải quiz | See source event detail below |
| `ST-13-EV-002` | `ST13-EV-02` / ST13-EV-02 — Xác nhận bắt đầu làm bài | See source event detail below |
| `ST-13-EV-003` | `ST13-EV-03` / ST13-EV-03 — Chọn CTA ôn lại bài giảng | See source event detail below |
| `ST-13-EV-004` | `ST13-EV-04` / ST13-EV-04 — Chọn xem lại attempt trước | See source event detail below |
| `ST-13-EV-005` | `ST13-EV-05` / ST13-EV-05 — Header, breadcrumb, support và footer links | See source event detail below |
| `ST-13-EV-006` | `Source heading` / Events không được suy ra từ static copy | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Alias không chứng minh event runtime.

## Current source behavior — 2026-12-05

- Route/page/service gọi GET #28 khi mở ST-13 và POST #29 chỉ sau thao tác Start; route handoff dùng `quizId` và attempt ID do response trả về.
- Cả hai server API yêu cầu Student auth. #28 và #29 chỉ cho quiz `PUBLISHED` có enrollment `ACTIVE` của Student gọi API. #28 trả 404 trước khi query questions/choices nếu gate không đạt. #29 lặp gate trong INSERT; nếu điều kiện đóng trước write thì trả 404 và không commit attempt.
- Predicate `ACTIVE` + `PUBLISHED` là quyết định DERIVED theo AC-16 và checked-in values, chưa có product-owner approval. Existing attempt limits, resume/idempotency và #29 owner/order giữa ST-13/F05/ST-14 vẫn là open design decisions. Focused #28/#29 suite: 23 passed; browser/live API/database/deployment chưa xác minh.

Phần “Trích từ DD nguồn” dưới đây giữ lại mô tả thiết kế cũ để truy vết; các dòng `NOT_FOUND`/`UNWIRED` và predicate chưa triển khai ở source excerpt không phải current source status.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: D. Đặc tả sự kiện

### ST13-EV-01 — Mở route và tải quiz

- **Element / loại:** route load; không phải control trong ảnh.
- **Tiền điều kiện:** người dùng mở route `/student/quizzes/:quizId`; Study Client route/service và Student Bearer request được khai báo trong source. Runtime session/deployment chưa xác minh.
- **Input:** URL `quizId` (catalog path `quiz_id:int64!`), Student Bearer JWT. Không nhận user ID, attempt ID, answer, query hoặc body từ route.
- **Xử lý:**
  1. Đọc `quizId`; cách chuẩn hóa/range/invalid-path response chưa được nguồn chốt. Không đoán HTTP 400/422 hoặc redirect.
  2. Kiểm tra auth/role theo contract server; không coi avatar/name mockup là xác thực.
  3. Gửi GET #28 tới `/api/v1/quizzes/{quiz_id}`. Header `Authorization: Bearer …`; không có body/query được catalog khai báo.
  4. Khi 200 `DESIGN_RESOURCE_RETRIEVED`, đọc `data` theo Quiz contract. Chỉ map field đã được schema/API owner xác nhận. `questions`, `QuizChoice`, duration nullability, answer policy và ordering chưa hoàn tất.
  5. Không trả `is_correct`; không tự ghép API #29, #30 hoặc attempt history trong lúc load.
  6. Local source maps 401/403 theo Student auth; #28 dùng 404 cho quiz vắng mặt, chưa `PUBLISHED`, hoặc Student không có enrollment `ACTIVE`. Không gọi 404 là `closed`; attempt-limit/resume policy vẫn chưa có.
  7. Cập nhật trạng thái UI chỉ sau khi có mapping được duyệt. “Sẵn sàng”/“đóng” không được suy ra từ sample badges hoặc một response 200 chưa có eligibility semantics.
- **API contract:** API #28 `GET /api/v1/quizzes/{quiz_id}`; Bearer JWT, role Student; path `quiz_id:int64!`; response `ApiEnvelope<Quiz>`; success `200 DESIGN_RESOURCE_RETRIEVED`; errors `401 DESIGN_AUTHENTICATION_REQUIRED`, `403 DESIGN_ACCESS_DENIED`, `404 DESIGN_RESOURCE_NOT_FOUND`, `500 DESIGN_INTERNAL_ERROR`. Catalog chưa khai báo 409, query, body, timeout, cache hay retry.
- **Output/side effect:** đọc dữ liệu quiz khi endpoint được triển khai; GET không có write được thiết kế. Không tạo attempt khi load. Cache/telemetry không được mô tả.
- **State/error:** source hiện xử lý loading/error và 404 not-found; `PUBLISHED` + enrollment `ACTIVE` gate được enforce trên server. Mapping 404 thành `closed` không được hỗ trợ. Network/path edge behavior vẫn theo source/DD hiện hành.
- **Status:** #28 route/module/query/tests and Study Client caller are source-wired; focused server tests pass 23 cases across #28/#29; runtime chưa xác minh.

### ST13-EV-02 — Xác nhận bắt đầu làm bài

- **Element / loại:** #16 button; Click.
- **Tiền điều kiện:** Student chủ động nhấn Start; page hiện gọi #29 sau explicit click. Local #29 requires `PUBLISHED` + caller's `ACTIVE` course enrollment. F05/ST-14 vẫn chưa thống nhất screen owner/order trong design.
- **Input:** `quiz_id` từ route; Student Bearer JWT. Không có request body, attempt number, `user_id`, idempotency key hoặc query param trong API catalog #29.
- **Xử lý:**
  1. Current Study Client sends #29 from ST-13 after explicit Start. Đây là current source behavior, chưa phải owner approval để đóng discrepancy với F05/ST-14; không gửi POST lặp từ ST-14.
  2. Theo ST-13 row riêng lẻ, candidate trigger là explicit click; không tự gửi POST khi GET #28 thành công hay khi trang render.
  3. Kiểm tra route/auth prerequisite theo contract đã được duyệt; không dùng “Attempt 2”, `2/3`, deadline hoặc màu xanh trong mockup như bằng chứng đủ quyền.
  4. Local source gửi POST #29 tới `/api/v1/quizzes/{quiz_id}/attempts` với Bearer Student; không gửi body/query. Server kiểm tra gate `PUBLISHED` + enrollment `ACTIVE` trước conflict lookup và trong INSERT.
  5. Đọc HTTP status và `businessCode`. Source dùng 404 khi gate không đạt, 409 cho attempt conflict, và auth guard trả 401/403. Attempt limit/expiry/resume, identity contract, path validation và initial response details còn mở.
  6. Với 201 `DESIGN_RESOURCE_CREATED`, kiểm tra envelope/`data.id` theo API #29 logical QuizAttempt. `answers[]`, `started_at` clock/format và nullability `submitted_at`/`score` vẫn cần chốt. Không lấy attempt ID từ copy trong PNG.
  7. Source hiện điều hướng tới ST-14 chỉ sau khi có `attemptId` hợp lệ; browser/runtime route guard chưa được xác minh.
  8. Với timeout/connection ambiguity, không tự động POST lại: idempotency/dedup/reconciliation chưa được thiết kế. Hành động tiếp theo cần API/product decision.
- **API contract:** API #29 `POST /api/v1/quizzes/{quiz_id}/attempts`; Bearer JWT, role Student; path `quiz_id:int64!`; không body/query; success `201 DESIGN_RESOURCE_CREATED`; errors `401 DESIGN_AUTHENTICATION_REQUIRED`, `403 DESIGN_ACCESS_DENIED`, `404 DESIGN_RESOURCE_NOT_FOUND`, `422 DESIGN_VALIDATION_ERROR`, `409 DESIGN_STATE_CONFLICT`, `500 DESIGN_INTERNAL_ERROR`.
- **Output/side effect:** theo AC-16/API #29 design, success tạo attempt trạng thái ban đầu `IN_PROGRESS`; legacy candidate persistence là `quiz_attempts`, trong khi V1-PILOT DDL dùng `assessment_attempts` với UUID/lifecycle khác. Chưa có runtime write hoặc schema mapping xác minh. Sau success handoff về ST-14 theo screen owner/order cần chốt.
- **Retry/duplicate:** API #29 chưa khai báo idempotency key hoặc chống concurrent create. Không retry POST mù sau response mất; conflict/recovery phải chờ contract.
- **Status:** #29 route/module/query/tests and ST-13 caller are source-wired; focused #28/#29 server suite passes 23 cases. Runtime and design owner/order approval remain unverified.

### ST13-EV-03 — Chọn CTA ôn lại bài giảng

- **Element / loại:** #17 CTA; Click.
- **Input:** không có lesson ID hoặc course context được xác nhận từ route/API #28 response.
- **Xử lý:** screenshot đưa ra CTA nhưng inventory không chỉ định event/API/destination. HTML companion không chứa CTA tương ứng; không thể lấy `lessonId` từ asset. Không gọi #24 hoặc gán route ST-11 bằng suy đoán.
- **Output/exception:** destination, preservation of quiz context/history và quyền xem lesson chưa có contract; cần quyết định trước implementation.
- **API:** không có API được xác nhận.
- **Status:** `BLOCKED — missing handoff/lesson context`.

### ST13-EV-04 — Chọn xem lại attempt trước

- **Element / loại:** #27 button; Click.
- **Input:** PNG có dữ liệu attempt mẫu nhưng không có attempt ID/data source trong route contract.
- **Xử lý:** inventory đưa GET #32 vào ST-16, không xác nhận ST-13 gọi #32. Không tự ghép kết quả sample với path `attempt_id` hay tự hiển thị nội dung đáp án.
- **Output/exception:** route/destination, owner authorization, rule khi attempt đang pending grading và policy lộ đáp án chưa được duyệt.
- **API:** không xác nhận API cho event tại ST-13; #32 không được gọi theo suy đoán.
- **Status:** `BLOCKED — history source and result handoff missing`.

### ST13-EV-05 — Header, breadcrumb, support và footer links

- **Element / loại:** #1–#5, #19, #28–#29; click/focus theo affordance trong ảnh.
- **Input:** click target; không có route parameters/context contract đầy đủ.
- **Current source:** companion HTML fallback có static anchors tới `/`, `/courses`, `/student/courses`, `/student/progress`, `/login`, `/register`; screenshot có labels/destinations khác. Không có Study Web handler hoặc route map để xác nhận browser transition.
- **Xử lý:** không tạo router/API event từ label; không khai báo `href` mới. Link semantics, target, focus, external navigation, history/back behavior cần được quyết định cùng Study Web routing.
- **Output/exception:** route change chưa xác minh; auth/session recovery và unavailable destination chưa có policy.
- **Status:** `UNWIRED / DESTINATION NOT CONFIRMED`.

### Events không được suy ra từ static copy

- Không tạo countdown/timer, visibility-change/tab-blocking, auto-save webhook, reconnect/restore, auto-submit, certificate generation hoặc scoring function từ #21–#24.
- API #30 là answer-save design ở ST-14; nó không chứng minh realtime autosave hoặc proctoring đang tồn tại.
- Search, notification, profile, “view attempt” và discussion links không có event/API trong ST-13 contract hiện tại.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
