# AD-02 — API Integration

> API/status dưới đây lấy từ inventory, API catalog và các extension được người dùng duyệt. Package-local API IDs chỉ là alias truy vết; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `chưa được nguồn hiện tại xác nhận`.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `AD-02-API-001` | #68 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `AD-02-API-002` | #105 | `POST /api/v1/admin/users` | EV-08 — approved Admin user-create extension | Bearer JWT; role=Admin |

## 2. Contract / source detail

- API refs trong inventory: #68; #105 là phần mở rộng Admin được người dùng duyệt ngoài AC_UNICA.
- Orchestration/data notes: GET #68 với filter/page và giữ query URL; local source chỉ search name/email, exact-match role/status, fixed page 20. API #105 tạo user theo role được chọn; export vẫn chưa được hỗ trợ.
- BE/source status and gate: #68 and #105 route/module sources exist locally; **DD BLOCKED; IMPLEMENTATION PARTIAL SOURCE:** role/status filter options and ID-search mismatch; export/audit/sync unsupported; Admin permission policy, PII/lifecycle and live schema remain open; authenticated browser/live runtime NOT VERIFIED.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: UserProfile mapping có thể dùng từ API #68

| Trường response | Kiểu / null | Ý nghĩa cho AD-02 | Giới hạn |
|---|---|---|---|
| `id` | integer, signed-int64 candidate | Cột mã user; dùng làm `user_id` khi mở detail. | Local source đọc legacy BIGINT; live schema chưa xác minh. |
| `full_name` | string | Cột họ và tên. | Không có display-name khác trong response này. |
| `email` | string | Cột email. | PII visibility cần owner xác nhận. |
| `role` | string | Cột vai trò. | Enum members và UI label mapping chưa được duyệt. |
| `status` | string | Cột trạng thái. | Enum members và nhãn UI chưa được duyệt. |
| `created_at` | datetime | Cột ngày tạo. | Quy tắc timezone/format hiển thị chưa được chốt. |
| `avatar_url` | string hoặc null | Có thể dùng cho avatar nếu UI quyết định hiển thị. | Screenshot không có avatar column trong bảng. |
| `phone` | string hoặc null | Không hiển thị trên bảng hiện tại. | Không thêm PII này vào list UI khi chưa có yêu cầu/quyền rõ ràng. |
| `updated_at` | datetime | Có trong profile response. | Không có cột tương ứng trong screenshot; không cần render ở AD-02. |
| `bio`, `password_hash` | Không có | Không render. | API #68 bỏ `bio`; SQL không chọn `password_hash`. |

### Trích từ DD nguồn: Nguồn truy vết

- [Inventory và flow screen](../../list_screen.md) · [Tracker DD](../../screen_stitch/dd_screens/PLAN.md)
- [Ảnh gốc](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/screen.png) · [HTML prototype](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/code.html) · [Ảnh marker](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/screen_annotated.png)
- [API catalog #68](../../../../../docs/lists/list_api.md) · [AC-31 activity diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio)
- [API #68 overview](../../../../../apps/study-server/docs/dd/68_admin_users_list/02_Overview.md) · [request](../../../../../apps/study-server/docs/dd/68_admin_users_list/03_Request.md) · [response](../../../../../apps/study-server/docs/dd/68_admin_users_list/04_Response.md) · [API DD overview](../../../../../apps/study-server/docs/dd/68_admin_users_list/02_Overview.md)
- [Study Web design target](../../../../../../.agents/web-study/design.md) · [Study Web source boundary](../../../../../../.agents/web-work/study/AGENTS.md)
- [Current API route](../../../../../apps/study-server/app/api/v1.py) · [API #68 query/view](../../../../../apps/study-server/app/modules/admin/api_68_admin_users_list/view.py) · [SQL](../../../../../apps/study-server/app/modules/admin/api_68_admin_users_list/query.py) · [validation](../../../../../apps/study-server/app/modules/admin/api_68_admin_users_list/validate.py) · [HTTP test source](../../../../../apps/study-server/tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py)

### Trích từ DD nguồn: Screen states và API mapping

| State | Entry condition | Expected UI | Current evidence |
|---|---|---|---|
| `loading` | Route load hoặc query thay đổi; #68 pending. | Giữ filter context, báo đang tải và tránh submit lặp. | Local page renders separate `role=status`; panel exposes `aria-busy`. |
| `ready` | HTTP 200, `items.length > 0`. | Render các row/metadata; actions điều hướng theo quyền/contract. | Local page renders response-backed rows and pagination; focused spec passes. |
| `empty` | HTTP 200, `items=[]`; có thể do chưa có user hoặc filter không match. | Nói rõ không có kết quả; không kết luận sync lỗi hoặc đang chạy. | Local loaded-empty state is separate from loading/error; does not claim sync status. |
| `filter-error` | #68 trả 422 cho `page` parse/range. | Giữ filter; liên kết lỗi với page state; cho phép sửa/đặt lại. Filter role/status unknown hiện không gây 422. | Local 422 alert offers page 1 recovery and preserves current filters/unrelated query; focused spec passes. |
| `unauthenticated` | #68 trả 401. | Dùng auth shell/session handling đã được duyệt. | Existing Admin layout shows login gate without a session; shared 401 UX/API response not browser-tested. |
| `forbidden` | #68 trả 403 khi token không có ADMIN claim. | Hiển thị access denied theo shared auth UX; không render danh sách cũ như mới. | API contract/source identifies 403; authenticated UI handling not verified. |
| `error` | #68 trả 500 hoặc network không xác định. | Thông báo an toàn và nút thử lại khi khả dụng; không lộ query/PII/raw SQL. | Local safe alert offers retry for retryable errors; focused spec passes. |

**Empty pagination:** API trả `page=1,size=20,total=0,total_pages=0`; mockup `0/0` chưa xác định có nghĩa current page hay record count. Chốt copy/UI representation trước implement.

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02.md)

### Current client/API source — 2026-11-21

AD02Page requires the exact #68 success code, validates the local UserProfile Page projection, fixed size 20, requested-page echo and safe total_pages arithmetic, and then compares LIST item count with the count-derived expected rows. Mismatches preserve returned users while hiding possibly stale totals/pagination and allowing retry of the applied URL query/page. This follows the checked-out local Page source; catalog/AC cardinality, role/permission and live schema remain unresolved.

### Current source extension — API #105 (2026-11-22)

`POST /api/v1/admin/users` is a user-approved extension outside AC_UNICA. Request fields: `full_name` (required, trimmed, 1–150 characters), `email` (required, trimmed/validated by the shared email helper, max 255), `password` (required; empty/all-whitespace rejected, otherwise passed unchanged to Argon2id), and `role` (`STUDENT|MENTOR|ADMIN`). The shared ADMIN guard runs before parsing the request body or querying data. A duplicate email returns HTTP 409 `DESIGN_STATE_CONFLICT`; malformed input returns 422 `DESIGN_VALIDATION_ERROR`; shared authentication returns 401/403; database/projection failures return safe HTTP 500. Success is HTTP 201 `DESIGN_RESOURCE_CREATED` with the existing safe `UserProfile`, including status `ACTIVE` and excluding password/hash.

The local server route and module plus the AD-02 caller are source-wired. API #105 focused fake-session tests pass 15/15 and AD-02 focused Angular tests pass 11/11. These results do not establish live database schema, authenticated browser behavior, or deployment.

### Current source extension — user CSV export (2026-12-14)

| API | Current call and projection | Safety/status |
|---|---|---|
| #114 | `POST /api/v1/admin/reports/directory/export?resource=users&filters=<JSON>`; filters contain only the applied `q`, `role` and `status`; API responds 202 `DESIGN_OPERATION_ACCEPTED` with an `ADMIN_DIRECTORY_EXPORT` Operation. | Bearer ADMIN; no page/limit is sent; server validates allowed fields/values and caps export size in the worker. |
| #18 | `GET /api/v1/operations/{operation_id}` for the accepted UUID. | Existing operation handler verifies the authenticated owner and issues a short-lived signed download URL only for retained artifacts. Client checks ID, kind, status, CSV format, expiry and secure URL protocol before exposing the link. |

The export contains `full_name`, `email`, `phone`, `role`, `status` and `created_at`. API #114/#18 fake-session and frontend results do not verify the live schema, object-storage configuration or authenticated browser flow.
