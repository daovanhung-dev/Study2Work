# ST-20 — Events (đặc tả xử lý)

## Current-source reconciliation — 2026-12-15

Study Web now routes ST-20, ST-21, ST-22 and notifications through the Student
Learning Workspace chrome. ST-20 requests API #21 with `aggregate=true`, maps
valid course progress rows, and pages API #20 with `status=ACTIVE` to resolve
course names by `course_id`. Unmatched rows remain visible by ID with a sync
warning. It displays only server-returned progress fields and does not derive
an overall KPI. Awards load independently through #38 with their own validation,
error and retry state. A failure or malformed row preserves valid data from the
same source; a #38 failure does not erase progress and a #21 failure does not
erase awards.

This source behavior does not close the canonical API #21 discrepancy: the
client endpoint catalog still declares `ApiEnvelope<UserProfile>`, while the
current server aggregate branch returns `{courses}`. Query grammar, response
contract, aggregate semantics and the award policy remain OPEN in the DD. Source
tests and a successful local build do not verify browser, live API, database or
deployed runtime behavior. The event definitions below retain the DD's expected
contract where it differs from current source.

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `ST-20-EV-001` | `ST20-EV-01` / ST20-EV-01 — Truy cập trang và kiểm tra session | See source event detail below |
| `ST-20-EV-002` | `ST20-EV-02` / ST20-EV-02 — Tải dữ liệu tiến độ qua API #21 | See source event detail below |
| `ST-20-EV-003` | `ST20-EV-03` / ST20-EV-03 — Tải achievement qua API #38 | See source event detail below |
| `ST-20-EV-004` | `ST20-EV-04` / ST20-EV-04 — Tổng hợp và map progress widget | See source event detail below |
| `ST-20-EV-005` | `ST20-EV-05` / ST20-EV-05 — Map danh sách achievement | See source event detail below |
| `ST-20-EV-006` | `ST20-EV-06` / ST20-EV-06 — Render empty/partial/error state của widget | See source event detail below |
| `ST-20-EV-007` | `ST20-EV-07` / ST20-EV-07 — Chọn course để mở ST-21 | See source event detail below |
| `ST-20-EV-008` | `ST20-EV-08` / ST20-EV-08 — Mở ST-22 Thành tích và chứng nhận | See source event detail below |
| `ST-20-EV-009` | `ST20-EV-09` / ST20-EV-09 — Empty-state CTA tới ST-08 | See source event detail below |
| `ST-20-EV-010` | `ST20-EV-10` / ST20-EV-10 — Header, breadcrumb và footer navigation | See source event detail below |
| `ST-20-EV-011` | `ST20-EV-11` / ST20-EV-11 — Xử lý lỗi request và session | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Alias không chứng minh event runtime.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: D. Đặc tả chi tiết sự kiện

### ST20-EV-01 — Truy cập trang và kiểm tra session

- **Trigger / điều kiện:** điều hướng tới route đề xuất `/student/progress`; chỉ Student đã xác thực theo inventory/API design.
- **Element kích hoạt / loại:** page lifecycle route `/student/progress` (không có marker UI riêng) / `Page Load`.
- **Input:** route không có path param; Student session được dùng bởi route/layout/API client.
- **Xử lý:** (1) route Student hiện được wire trong Study Web; (2) giữ Student Learning Workspace chrome cho ST-20/ST-21/ST-22; (3) server vẫn phải kiểm tra quyền với mỗi `/me` request; (4) browser/live session chưa được xác minh trong task này.
- **Output:** source route và shell metadata đã được kiểm tra bằng Angular tests; browser runtime và redirect/copy policy theo từng API error chưa được xác minh.
- **Ngoại lệ:** API catalog có 401/403; không có route-level behavior hoặc code ngoài catalog được thêm vào.

### ST20-EV-02 — Tải dữ liệu tiến độ qua API #21

- **Trigger / điều kiện:** page entry sau khi có session Student; inventory yêu cầu request độc lập cho progress widget.
- **Element kích hoạt / loại:** page lifecycle ST-20 / `API Request (GET)`; precondition là Student session theo design contract.
- **Input:** `GET /api/v1/users/me/progress`; Bearer token; client gửi `aggregate=true`; không có body.
- **Xử lý:** (1) service gọi API #21 qua Study Web API client; (2) page kiểm tra response aggregate `{courses}` bằng guard; (3) nếu có progress rows, page đọc tiếp các trang #20 với `status=ACTIVE` để ghép tên theo `course_id`; (4) catalog vẫn ghi `ApiEnvelope<UserProfile>`, vì vậy implementation hiện theo server source chứ chưa được phản ánh trong canonical client contract; (5) retry chỉ áp dụng cho widget tiến độ.
- **Output:** progress rows hợp lệ từ #21 được render. Nếu tên không ghép được, card giữ `course_id` và hiện cảnh báo đồng bộ. Contract mismatch vẫn OPEN.
- **Lỗi:** catalog chỉ khai báo 401 `DESIGN_AUTHENTICATION_REQUIRED`, 403 `DESIGN_ACCESS_DENIED`, 500 `DESIGN_INTERNAL_ERROR`. Query parse, timeout và network failures chưa có response/business-code contract. Catalog không khai báo 404/422.

### ST20-EV-03 — Tải achievement qua API #38

- **Trigger / điều kiện:** page entry; inventory yêu cầu độc lập với #21.
- **Element kích hoạt / loại:** page lifecycle ST-20 / `API Request (GET)`; precondition là Student session theo design contract.
- **Input:** `GET /api/v1/users/me/achievements`; Bearer token; overview không truyền `course_id`.
- **Xử lý:** (1) ST-20 gọi #38 độc lập với progress widget; (2) page kiểm tra award response bằng shared guard; (3) hiển thị dữ liệu server trả về, không tự sinh locked/earned badges; (4) giữ retry/error state riêng cho awards.
- **Output:** awards hợp lệ được render. Chi tiết award policy, pagination/order và canonical response projection vẫn OPEN trong DD.
- **Lỗi:** catalog chỉ khai báo 401 `DESIGN_AUTHENTICATION_REQUIRED`, 403 `DESIGN_ACCESS_DENIED`, 500 `DESIGN_INTERNAL_ERROR`; không khai báo 404/422, parse failure hoặc transport policy.

### ST20-EV-04 — Tổng hợp và map progress widget

- **Trigger / điều kiện:** API #21 trả response aggregate.
- **Element kích hoạt / loại:** API #21 response / `Response Mapping` nội bộ.
- **Input:** danh sách course progress từ server; tên khóa học được tra từ các trang ACTIVE của #20.
- **Xử lý:** (1) guard loại bỏ record không hợp lệ và giữ các record hợp lệ; (2) nối tên bằng `course_id`; (3) không cộng thành KPI tổng; (4) chỉ render các count/percentage do server trả về và chỉ dùng percentage server trả khi record cho phép; (5) nếu join không đầy đủ, giữ row bằng ID và cảnh báo đồng bộ.
- **Output:** progress cards theo course cùng trạng thái loading/empty/error/retry của source; không suy ra số liệu từ lesson history hay client.
- **Ngoại lệ:** response sai shape giữ widget ở error state; record sai định dạng được bỏ qua và cảnh báo, không làm mất record hợp lệ khác.

### ST20-EV-05 — Map danh sách achievement

- **Trigger / điều kiện:** API #38 trả response được shared guard chấp nhận.
- **Element kích hoạt / loại:** API #38 response / `Response Mapping` nội bộ.
- **Input:** record awards từ API #38.
- **Xử lý:** (1) chỉ hiển thị record nguồn hợp lệ; (2) không tự tính điều kiện từ lessons/quizzes/assignments; (3) không tạo locked state, chứng nhận, link tải hoặc badge action; (4) giữ award policy và paging semantics ở trạng thái OPEN.
- **Output:** awards từ server được hiển thị với trạng thái tải/lỗi/thử lại riêng.
- **Ngoại lệ:** empty Page, unknown achievement code, duplicate award và course filter behavior chưa có policy.

### ST20-EV-06 — Render empty/partial/error state của widget

- **Trigger / điều kiện:** có kết quả riêng từ progress (#21 và #20 lookup) và awards (#38); mỗi widget có state riêng.
- **Element kích hoạt / loại:** kết quả success/empty/error của từng request / `Widget State Transition` nội bộ; precondition là request tương ứng đã có outcome.
- **Input:** progress, course-name lookup và awards có loading/success/empty/error outcome riêng.
- **Xử lý:** (1) progress và awards có lỗi/retry riêng; (2) #20 lookup chỉ bắt đầu sau khi #21 có progress rows; (3) một nguồn lỗi không xoá dữ liệu hợp lệ từ nguồn kia; (4) không coi lỗi hoặc malformed rows là empty thành công.
- **Output:** loading, partial, empty, error và retry state được triển khai trong source; browser runtime chưa được xác minh. Các khác biệt với thứ tự AC-18 vẫn là discrepancy cần chốt trong DD.
- **Ngoại lệ:** late response, race, refresh, stale cache và cancellation behavior chưa có nguồn.

### ST20-EV-07 — Chọn course để mở ST-21

- **Trigger / điều kiện:** Student chọn course progress card có course ID từ #21.
- **Element kích hoạt / loại:** progress course detail link / `Click`.
- **Input:** course ID từ response #21 hoặc nguồn được duyệt; kiểu/API #37 cần được xác nhận với ST-21.
- **Xử lý:** (1) kiểm tra ID đến từ data được xác nhận, không parse từ copy; (2) không gửi user ID; (3) route dự kiến `/student/progress/:courseId`; (4) ST-21 cần gọi #37 theo course_id và phải áp dụng access policy phía server; (5) giữ link back về ST-20 nếu router được wire.
- **Output:** link điều hướng tới `/student/progress/:courseId`; route dùng Learning Workspace chrome. Browser handoff chưa được xác minh.
- **Ngoại lệ:** course không tồn tại/không thuộc user, route parse và lỗi #37 cần theo contract ST-21/#37; không thêm status cho #21.

### ST20-EV-08 — Mở ST-22 Thành tích và chứng nhận

- **Trigger / điều kiện:** Student mở route achievements.
- **Element kích hoạt / loại:** route `/student/achievements` / `Navigation`.
- **Input:** course filter chỉ nếu user chọn course và policy #38 xác nhận truyền filter; nếu không, danh sách overview scope chưa được định nghĩa.
- **Xử lý:** (1) không tự thêm query parameter; (2) route đề xuất `/student/achievements`; (3) ST-22 dùng API #38 theo contract chung; (4) không cấp/chứng nhận tại client; (5) truyền selected course chỉ khi route/handoff được chốt.
- **Output:** ST-22 route tồn tại và chia sẻ Learning Workspace chrome; browser navigation chưa được xác minh.
- **Ngoại lệ:** không tạo badge detail/download action vì #38 không khai báo.

### ST20-EV-09 — Empty-state CTA tới ST-08

- **Trigger / điều kiện:** người dùng bấm “Xem khóa học của tôi” trong HTML empty-state prototype.
- **Element kích hoạt / loại:** `ST20-EL-09` / `Click`; precondition là static empty-state anchor hiển thị.
- **Input:** anchor `/student/courses`; không có course ID.
- **Xử lý:** (1) CTA điều hướng tới `/student/courses`; (2) không mang theo fabricated progress/course payload.
- **Output:** ST-08 là route Student hiện hành; browser transition chưa được xác minh.
- **Ngoại lệ:** nếu ST-08 không khả dụng hoặc session hết hạn, handling thuộc route/auth contract chưa có.

### ST20-EV-10 — Header, breadcrumb và footer navigation

- **Trigger / điều kiện:** kích hoạt brand/nav/breadcrumb/footer link trong HTML prototype.
- **Element kích hoạt / loại:** anchors thuộc `ST20-EL-01`, `-02`, `-03`, `-11`, `-12`, `-15`, `-16` / `Click`; precondition là anchor tương ứng được render.
- **Input:** anchor labels/hrefs tĩnh; một số anchor không có destination runtime.
- **Xử lý:** (1) chỉ xác định element/link label từ prototype; (2) không suy ra search, notification, profile hoặc help API; (3) active nav `Tiến độ` là trạng thái trình bày; (4) back/navigation target phải lấy từ route design được duyệt.
- **Output:** không có destination nào được xác nhận bởi Study Web runtime.
- **Ngoại lệ:** link `#`, destination thiếu, auth hoặc browser back behavior chưa được đặc tả.

### ST20-EV-11 — Xử lý lỗi request và session

- **Trigger / điều kiện:** #21 hoặc #38 trả lỗi đã khai báo, hoặc transport không nhận response.
- **Element kích hoạt / loại:** outcome callback của request #21/#38 / `API Response Error` hoặc `Transport Error`; precondition là request tương ứng đã được bắt đầu.
- **Input:** HTTP/business code theo từng endpoint; catalog #21/#38 có 401/403/500 với code tương ứng; transport error không phải business code catalog.
- **Xử lý:** (1) giữ lỗi gắn với API/widget tương ứng; (2) 401 = `DESIGN_AUTHENTICATION_REQUIRED`, 403 = `DESIGN_ACCESS_DENIED`, 500 = `DESIGN_INTERNAL_ERROR`; (3) không hiển thị nội dung protected/achievement nếu request tương ứng bị từ chối; (4) không quy định retry/redirect/circuit breaker/cache khi chưa có policy; (5) không tự chuyển 404/422 sang error mapping vì catalog không khai báo hai mã này.
- **Output:** expected page có thể partial nếu policy inventory được duyệt; copy, retry control và session recovery cần product/auth contract. Runtime hiện chưa thể xác minh.
- **Ngoại lệ:** malformed query, malformed envelope, timeout, offline và một widget success/một widget fail chưa có policy đầy đủ.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
