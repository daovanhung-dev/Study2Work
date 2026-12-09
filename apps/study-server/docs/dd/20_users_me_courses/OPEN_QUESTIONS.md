# OPEN_QUESTIONS

Các câu hỏi dưới đây chặn việc chuyển API #20 DD sang Ready/Final hoặc dùng làm contract triển khai. Bản Draft giữ response type và query inputs đang có trong catalog, không tự chọn câu trả lời.

## Q-20-01 — Response là UserProfile hay danh sách Course?

<a id="q-20-01"></a>

**Bằng chứng**

- The current [API catalog](../../../../../docs/lists/list_api.md) declares `ApiEnvelope<Page<CourseSummary>>`.
- The current server response model and ST-24 client use the matching `items` + `pagination` shape.
- AC-13 calls API #21 separately for progress and merges Course + progress at the client.

**Task-local resolution (2026-12-05)**

- Keep `ApiEnvelope<Page<CourseSummary>>` for API #20. This resolves the confirmed DTO mismatch; no progress fields are added to the course list.
- The old UserProfile-related discrepancy is closed. Pagination defaults, status semantics, empty-state details and owner approval remain separate questions below.

## Q-20-02 — status lọc trạng thái nào?

<a id="q-20-02"></a>

**Bằng chứng**

- Catalog khai báo query status là optional string.
- DB design có enrollments.status và courses.status; enum đầy đủ không được khai báo trong API #20 row.

**Vấn đề**

- Chưa biết filter áp dụng trên Enrollment hay Course, enum hợp lệ, case sensitivity, default hoặc cách xử lý giá trị không hợp lệ.

**Ảnh hưởng**

- Không thể chốt query predicate, request validation, 422 condition hoặc test case cho filter.

**Cần quyết định**

- Xác nhận target column, giá trị hợp lệ, semantics và hành vi khi status bị bỏ qua hoặc không hợp lệ.

## Q-20-03 — page pagination được định nghĩa ra sao?

<a id="q-20-03"></a>

**Bằng chứng**

- Catalog chỉ khai báo page:int32?.
- API #20 now declares `Page<CourseSummary>`; the exact page base, size/default, maximum, ordering and metadata policy still need confirmation.

**Vấn đề**

- Chưa có page base, page size/default, max, ordering ổn định, total-count policy hoặc meta response mapping.

**Ảnh hưởng**

- Không thể chốt LIMIT/OFFSET, thứ tự kết quả, tính tái lập giữa các trang hoặc pagination metadata.

**Cần quyết định**

- Xác nhận semantics của page và các pagination fields cần trả; cập nhật catalog contract trước khi DD lên Ready.

## Q-20-04 — Kết quả không có khóa học có wire shape nào?

<a id="q-20-04"></a>

**Bằng chứng**

- AC-13 diagram requires an empty state when no course is available. Current source returns an empty `items` list and `total_pages: 0` when no enrollment matches.

**Vấn đề**

- Diagram xác định hành vi UI, không xác định API trả collection rỗng, null, envelope khác hay một status khác.

**Ảnh hưởng**

- Client/backend không thể thống nhất điều kiện empty state từ wire response.

**Cần quyết định**

- Confirm the empty-page semantics and keep them aligned with the resolved `Page<CourseSummary>` payload.

## Q-20-05 — JWT subject map sang Enrollment.user_id thế nào?

<a id="q-20-05"></a>

**Bằng chứng**

- Endpoint /users/me/courses và actor Student biểu thị dữ liệu của user hiện tại.
- Current [auth.py](../../../app/utils/auth.py) parse JWT sub là số dương thành user ID và yêu cầu role STUDENT.
- DB design liên kết enrollments.user_id tới users.id.
- Current API #20 route/query binds the parsed Student user ID to `enrollments.user_id`; deployed runtime remains unverified.

**Vấn đề**

- Current local source supplies the identity guard and user ID predicate. The behavior of a valid token after user removal and deployed identity mapping are not verified.

**Ảnh hưởng**

- Không thể tuyên bố predicate e.user_id = JWT sub đã chạy; ownership scope chỉ có thể ghi là candidate/derived trong Draft.

**Cần quyết định**

- Confirm the identity mapping and missing-user behavior against the deployed authentication/database environment before promoting this Draft.
