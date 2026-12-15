# ST-20 — Data Flow & State

## Current-source reconciliation — 2026-12-15

ST20 requests #21 aggregate and independently reads #38. The current #21
handler returns per-course rows in `data.courses`; it delegates each course to
#37. ST20 uses paginated #20 ACTIVE course summaries for names and keeps valid
#21 rows by ID if the name lookup is incomplete. Progress state, course-name
state and award state have independent retries. The UI renders only returned
#21/#38 fields and does not synthesize an overall KPI or certificate.

The source excerpts below preserve the older OPEN API #21 contract and screen
DD assumptions. Current handler behavior does not approve or rewrite that API
contract, and runtime/database behavior remains unverified.

## 1. Nguồn dữ liệu
| Field / object | Type | Source | Destination | Cập nhật khi |
|---|---|---|---|---|
| Chỉ liệt kê theo bằng chứng trong excerpt bên dưới | Theo DD/API source | API/inventory/design; status phải giữ nguyên | UI/state nêu ở DD nguồn | Theo event source |

## 2. State model

> Không tạo DTO/ViewModel mới khi chưa có contract. State, DTO và mapping được trích nguyên ngữ cảnh từ DD nguồn bên dưới.

## 3. API DTO → ViewModel mapping

### Trích từ DD nguồn: B. Luồng hoạt động tổng thể

1. **Đi vào màn hình:** route `/student/progress` và Student route group hiện có trong Study Web source; browser/deep-link runtime chưa được xác minh.
2. **Xác thực/ủy quyền:** client dùng Student Bearer session và route metadata; quyền truy cập live vẫn do server xác định từ principal `/me`. Browser session và từng lỗi 401/403 chưa được xác minh trong task này.
3. **Khởi tạo request:** ST20 gọi #21 với `aggregate=true` và #38 độc lập; khi #21 có rows, #20 ACTIVE course summaries được đọc theo trang để tìm tên. AC-18 vẫn mô tả thứ tự #21→#37→#38 nên orchestration discrepancy chưa được chốt.
4. **Kiểm tra response:** client guard kiểm tra `data.courses` của API #21 và các response #20/#38 theo source models. Catalog/DD #21 vẫn khai báo `ApiEnvelope<UserProfile>`; không xem server source là phê duyệt thay đổi contract.
5. **Map dữ liệu:** UI chỉ hiển thị các count/percentage server trả về; tên khóa được ghép theo `course_id`, còn unmatched rows giữ ID và cảnh báo. Không tính KPI tổng hay award ở client.
6. **Cập nhật widget:** source giữ progress, course-name lookup và awards ở các state riêng; lỗi/empty/malformed response không làm mất dữ liệu hợp lệ của widget khác. Focused source tests cover các nhánh này; browser runtime và visual acceptance chưa được xác minh.
7. **Tương tác và điều hướng:** progress card link mở `/student/progress/:courseId`; ST-22 dùng `/student/achievements`; CTA tới khóa của tôi dùng `/student/courses`. Các route đã được đăng ký; browser handoff chưa xác minh.
8. **Lỗi và rời trang:** progress và awards có retry/error riêng; #20 lookup lỗi vẫn để progress rows hiển thị bằng ID. Catalog codes và live transport/timeout behavior chưa được kiểm tra qua API runtime.

### Trích từ DD nguồn: E. Ma trận trạng thái và điều hướng

### E.1. Trạng thái

| State | Điều kiện | UI / hành động được phép |
|---|---|---|
| Browser runtime chưa xác minh | ST-20 route đã có trong Study Web source | Route/source tests không chứng minh browser hoặc deployed runtime. |
| Loading | Expected request #21/#38 đang chờ | Inventory ghi `loading`; skeleton/layout và request ordering chưa được duyệt. |
| Progress success | Current #21 aggregate response passes the source guard | Source fields render by course; canonical projection/aggregate semantics remain OPEN. |
| Achievement success | #38 response passes the source guard | Recorded awards render; award policy/source remains OPEN. |
| Partial | Progress or awards succeeds while another source fails/is pending | Widget states and retries are separate; AC-18 sequencing remains unresolved. |
| Empty | API/widget trả empty theo contract được chốt | Không đồng nhất no-enrollment, no-progress, no-award hoặc sync pending; empty semantics hiện chưa có. |
| API 401 | API trả `DESIGN_AUTHENTICATION_REQUIRED` | Yêu cầu xử lý session theo auth flow chung; ST-20 redirect/copy chưa xác định. |
| API 403 | API trả `DESIGN_ACCESS_DENIED` | Không hiển thị dữ liệu bị từ chối; access policy/copy chưa xác định. |
| API 500 | API trả `DESIGN_INTERNAL_ERROR` | Giữ error state cho widget; không lộ nội bộ; retry chưa được định nghĩa. |
| Transport / parse error | Không nhận API response hoặc envelope không hợp lệ | Source preserves valid rows and exposes widget error/retry; live transport behavior is not verified. |
| HTML prototype empty | Static fallback được render từ `code.html` | Chỉ là hình tham khảo; không khẳng định API empty, loading hay sync pending. |

### E.2. Điều hướng và dữ liệu truyền

| From / action | Target | Data dependency | Current status |
|---|---|---|---|
| ST-01 dashboard widget/link | ST-20 | Student session; course context optional | Student route source is registered; browser handoff unverified. |
| ST-08 course list/progress | ST-20 | User/session context | Student route source is registered; browser handoff unverified. |
| ST-19 result page | ST-20 | No separate data handoff contract | Student route source is registered; browser handoff unverified. |
| Empty-state CTA | ST-08 `/student/courses` | No course ID | Route target exists in Student source; browser transition unverified. |
| Chọn course progress | ST-21 `/student/progress/:courseId` | Course ID from valid #21 row | Link and route source exist; browser handoff unverified. |
| Xem tất cả achievements | ST-22 `/student/achievements` | Optional course filter remains open | Route source exists; browser handoff unverified. |
| Header/footer/breadcrumb | Global/Student pages | Route destinations/session guard | Current layout/router source exists; browser behavior unverified. |

### E.3. Quyền và phiên

- Bearer Student transport and authenticated route source exist; live authentication is not verified.
- `/me` không được phép nhận user identity tùy chọn từ client; server phải lấy principal từ token.
- 401/403 phải được giữ đúng business code catalog; không tự suy ra redirect/reauth pattern ở ST-20.
- Không trả/giữ progress hoặc achievement đã từ chối; không đưa token, user identity hoặc thông tin riêng vào route query.

## 4. Luồng đọc (Read)
- Orchestration từ inventory: GET #21 và #38 độc lập; render từng widget theo trạng thái API riêng.
- Chi tiết current/source mapping: xem [API Integration](04-api-integration.md) và DD nguồn.

## 5. Luồng ghi (Write)
- Chỉ mô tả mutation được DD/API source nêu; không thêm endpoint hoặc side effect.
- Source trace: [ST-20](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md)

## 6. Cache / concurrency / lifecycle
- Cache, race, cleanup, pagination: xem các section source bên dưới; nếu không có bằng chứng thì để `CẦN_XÁC_NHẬN`.

## 7. Data errors & security
- Theo error/security/source-status section của DD nguồn; không coi state trong mockup là runtime behavior.

## 8. Trace
[Events](02-events.md) · [API](04-api-integration.md) · [Rules](05-business-rules.md)
