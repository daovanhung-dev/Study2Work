# AD-01 — Navigation

> **Current source note (2026-12-05):** `/admin` is the AdminLayout default child route; the shell gates AD-01 on the in-memory `ADMIN` session. Three shortcut cards use Angular `routerLink` to existing routes, and the shared “Báo cáo” menu item routes to `/admin/reports/community-impact` (AD-24). AD-01 data is locally wired to #101; KPI/date semantics and report-specific permission remain open. Live runtime is unverified. Prototype-only anchors and timers are historical.

## 1. Route definition
- Current route in inventory: `/admin`
- Status: `/admin` is registered in current Admin routes and renders AD01Page inside AdminLayout; deployment/runtime unverified.
- Route params/types: Không có route param được biểu diễn trong inventory string; route runtime vẫn chưa xác minh.
- Query params/defaults: preserve the inventory route string; detailed parsing rules only from source DD.
- Route/session behavior: `AdminLayout` accepts only the in-memory `ADMIN` session; server #101 also applies the shared `ADMIN` role guard. A report-specific permission rule remains unconfirmed.

## 2. Điểm vào
| From screen/route | Trigger | Params | Guard / fallback |
|---|---|---|---|
| AdminLayout login/session | Valid Admin session opens the default child route. | In-memory profile and Bearer session from API #03 | `AdminSessionService` accepts only role `ADMIN`; report authorization for #101 remains unresolved |

## 3. Điểm ra
| Destination | Trigger | Params | Điều kiện |
|---|---|---|---|
| [AD-02](../AD-02-DanhSachNguoiDung/00-overview.md), [AD-06](../AD-06-DanhSachKhoaHocQuanTri/00-overview.md), [AD-10](../AD-10-HangDoiKiemDuyetNoiDung/00-overview.md) | User selects one of three shortcut cards | No dashboard data | Angular `routerLink` points to source-routed child pages |

## 4. Back / refresh / deep link
- Back behavior: xem source DD; không mặc định browser history.
- Preserve filters/scroll/form state: chỉ nếu source có nêu, nếu không `CẦN_XÁC_NHẬN`.
- Refresh/direct URL: Angular route is declared; reload requires a fresh Admin session because the current session is tab-memory only.
- Invalid/missing ID: theo source DD/backend contract; không tự tạo validation.
- Not authenticated/authorized: theo source role guard; xem [Business Rules](05-business-rules.md).

## 5. Diagram
```mermaid
flowchart LR
  S0["AD-01 Dashboard quản trị"] --> S1["AD-02"]
  S0["AD-01 Dashboard quản trị"] --> S2["AD-06"]
  S0["AD-01 Dashboard quản trị"] --> S3["AD-24"]
```

## Source navigation and flow detail

### Trích từ DD nguồn: E. Ma trận trạng thái và điều hướng

### Screen states

| State | Điều kiện | UI / chuyển tiếp | Trạng thái chứng cứ |
|---|---|---|---|
| `UNWIRED` | Historical status before the current local route and #101 caller were added. | Not the current AD-01/#101 source state; live API/DB runtime remains unverified. | Historical checkpoint only; #102–#103 remain unwired. |
| `Loading` | Current page load, preset change or refresh starts #101. | Page displays loading state and disables the period/refresh controls. | Implemented locally; live runtime unverified. |
| `Ready` | #101 returns a valid success envelope for the selected period. | Current page displays the returned date range and four created-record counts. | Implemented locally; KPI mapping remains unapproved. |
| `Partial` | Inventory nêu state này. | API #101 không định nghĩa partial marker, metric-level status hoặc lỗi từng phần; không thể suy ra card nào hidden/failed. | `OPEN / BLOCKER`. |
| `No data` | Current count queries return zero for empty sources. | #101 currently returns `"0"` for each empty count and the page displays it. | Source behavior only; empty-result semantics remain unapproved. |
| `Authentication required` | AdminLayout session gate and #101 shared guard handle authentication/role failures. | Admin login appears without an accepted session; #101 401 maps to session-expired copy. | Role behavior is source-wired; report-specific permission remains open. |
| `Access denied` | #101 shared guard can return 403 for non-Admin roles. | AD01Page maps 403 to permission-denied copy. | Source behavior; dedicated report permission remains unresolved. |
| `Error` | Malformed response, server error or other request failure; local #101 date validation also returns 422. | AD01Page shows safe error copy and retry; catalog has no 422 entry. | Current source behavior; error contract discrepancy remains open. |
| `Refreshing` | User selects a preset or invokes refresh/retry. | Page sends #101 and disables period/refresh buttons while loading. | Implemented locally; date policy remains `DERIVED`. |

### Điều hướng và dữ liệu

| Từ | Đến | Dữ liệu / điều kiện | Hiện trạng |
|---|---|---|---|
| Admin session → AD-01 | `/admin` | Role `ADMIN` from #03 login is kept in tab memory; #101 shares the role guard, while report-specific permission is unresolved. | Route/layout/page/caller are source-wired locally; deployment unverified. |
| AD-01 → AD-02 | `/admin/users` | No dashboard data is required; API #68 belongs to the destination. | Angular `routerLink`; destination route is declared. |
| AD-01 → AD-06 | `/admin/courses` | API #73 belongs to the destination. | Angular `routerLink`; destination route is declared. |
| AD-01 → AD-10 | `/admin/content/pending` | API #78 belongs to the destination. | Angular `routerLink`; destination route is declared. |
| AdminLayout → AD-24 | `/admin/reports/community-impact` | Shared “Báo cáo” menu item; #102 has its own date/segment contract. | Angular `routerLink` and destination route are declared; AD-24 data remains unavailable because #102 is absent. |
| AC-38 summary → #102 | `GET /api/v1/admin/reports/community-impact` | AC-38 đặt #102 sau #101; không tự nối segment/query hoặc gộp metric. | Diagram/contract expected; API #102 chưa runtime. |
| AC-38 optional export → #103 / #18 | Endpoint #103, có thể theo dõi operation | Export là nhánh downstream; #103/#18 có discrepancy về operation/result contract. | Không khởi tạo từ AD-01 hiện tại. |

### Trích từ DD nguồn: B. Luồng hoạt động tổng thể

### Current source and expected behavior

1. Current `/admin` route and AdminLayout exist locally. The shell accepts only an in-memory `ADMIN` session from #03; a dedicated report permission rule remains unconfirmed.
2. The current page starts with `last30` and computes inclusive Vietnam-calendar dates for its presets. These are local `DERIVED` defaults, not an approved date policy.
3. The client currently sends Bearer-authenticated `GET /api/v1/admin/reports/summary` with both `from` and `to`; it sends no body or path parameter.
4. Local #101 source applies the shared `ADMIN` guard and runs four read-only date-count queries. Dedicated report permission, KPI definitions and live schema/runtime remain unverified.
5. The current page validates the success envelope, period, four metric keys, decimal-string values and `generated_at`, then displays returned counts. Their mapping to the Stitch cards still needs approval.
6. Current page displays the returned date range and metric counts in page-local state; it does not calculate KPI values in the client.
7. The client maps 401/403 to dedicated copy and other failures to safe error copy with retry. The server locally maps invalid/reversed dates to 422 `DESIGN_VALIDATION_ERROR`, which is absent from the catalog; timeout/cache policy remains open.
8. Sau summary, AC-38 tiếp tục API #102 cho community impact; nhánh export #103 là optional. Đây là downstream flow, không đồng nghĩa dashboard phải tự gọi #102/#103 hoặc API #18.

### Historical prototype HTML behavior

- Document mở trực tiếp như prototype tĩnh; không có fetch/Axios/XHR, API handler, Study Web route hay state store.
- Date controls và “Xem toàn bộ nhật ký kiểm toán” đang disabled.
- Refresh chỉ thêm class `rotate-180` cho icon, bỏ class sau 700 ms và chặn click lặp trong khoảng timer; không làm mới số liệu.
- Primary nav và footer anchors trỏ `#`; notification button không có listener. Ba quick links là native anchors tới path admin nhưng không có app router để xác nhận đích.
- Các KPI/status/audit/identity trong ảnh không lấy từ API. `--` không được hiểu là 0 hoặc response no-data.
