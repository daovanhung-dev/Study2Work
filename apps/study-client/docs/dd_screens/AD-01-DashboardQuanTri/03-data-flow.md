# AD-01 — Data Flow & State

> **Current source note (2026-12-05):** `/admin` renders `AD01Page` under `AdminLayout`; the page calls #101 on entry, preset selection and refresh. Current source computes inclusive Vietnam-calendar bounds for `today`/`last7`/`last30` (default `last30`), and renders the returned four created-record counts. Activity, audit and service-health data remain unavailable. KPI/date policy and report-specific permission remain unapproved; live API/DB/runtime is unverified. Prototype-only behavior is separated below.

## 1. Nguồn dữ liệu
| Field / object | Type | Source | Destination | Cập nhật khi |
|---|---|---|---|---|
| `AdminSessionService` profile/token | In-memory session from API #03 | `AdminLayout` identity/session shell | When Admin session is set | Entry into Admin routes |
| `selectedPeriod` / `selectedRange` | `AD01Page` + `createAD01DateRange()` | Local period control; current default `last30`, inclusive Vietnam-calendar dates | On init and preset selection | Calls #101 with both bounds |
| `ReportSummary` | API #101 via `AD01ReportService` / `AdminApiService` | Period, four metric keys/labels/count strings, `generated_at` | On page load, preset selection and refresh | Validated before metrics render |

## 2. State model

> Không tạo DTO/ViewModel mới khi chưa có contract. State, DTO và mapping được trích nguyên ngữ cảnh từ DD nguồn bên dưới.

## 3. API DTO → ViewModel mapping

### Trích từ DD nguồn: B. Luồng hoạt động tổng thể

### Current source flow and expected-behavior boundary

1. Current `/admin` route renders AD01Page inside AdminLayout after the in-memory session accepts role `ADMIN`. Live deployment/runtime is unverified; a separate report permission policy is not established.
2. The page currently starts with `last30`, then computes inclusive Vietnam-calendar bounds for each active preset. These defaults, timezone and boundaries are local `DERIVED` behavior, not approved policy.
3. `AD01ReportService` sends Bearer-authenticated `GET /api/v1/admin/reports/summary` with both `from` and `to`; no body or path parameter is sent.
4. Local #101 source applies the shared `ADMIN` role guard, normalizes the date range and runs four independent read-only `COUNT(*)` queries. Live schema, timestamp interpretation and DB deployment are unverified; report-specific permission and KPI meaning remain open.
5. On HTTP 200, the page validates the envelope, exact requested period, four expected keys, decimal-string counts and parseable `generated_at`, then displays returned labels/counts. This source mapping does not approve those metric definitions or their match to Stitch.
6. The response period and values remain page-local state; refresh repeats #101 for the selected preset. No client-side KPI aggregation or report cache is used.
7. The page shows dedicated copy for 401/403 and generic safe copy for malformed responses/other errors, with retry. The server locally returns 422 `DESIGN_VALIDATION_ERROR` for invalid/reversed dates, which is not listed in the catalog. Timeout/cache/partial-result policy remains open.
8. AC-38 continues to #102 and optional #103; these downstream calls are not initiated by AD-01. #102/#103 implementation remains absent.

### Historical prototype HTML behavior

- Document mở trực tiếp như prototype tĩnh; không có fetch/Axios/XHR, API handler, Study Web route hay state store.
- Date controls và “Xem toàn bộ nhật ký kiểm toán” đang disabled.
- Refresh chỉ thêm class `rotate-180` cho icon, bỏ class sau 700 ms và chặn click lặp trong khoảng timer; không làm mới số liệu.
- Primary nav và footer anchors trỏ `#`; notification button không có listener. Ba quick links là native anchors tới path admin nhưng không có app router để xác nhận đích.
- Các KPI/status/audit/identity trong ảnh không lấy từ API. `--` không được hiểu là 0 hoặc response no-data.

### Trích từ DD nguồn: E. Ma trận trạng thái và điều hướng

### Screen states

| State | Điều kiện | UI / chuyển tiếp | Trạng thái chứng cứ |
|---|---|---|---|
| `Report unavailable` | Current request is malformed or fails. | Page renders unavailable metric placeholders and an error message with retry. | Current error state; not evidence that #101 is unwired. |
| `Loading` | Page entry, preset selection or refresh starts #101. | Page shows loading copy/placeholders and disables the period/refresh buttons. | Implemented locally; live runtime unverified. |
| `Ready` | #101 returns a valid success envelope for the selected range. | Page shows the returned period and four created-record counts. | Implemented locally; metric definitions/card semantics remain unapproved. |
| `Partial` | Inventory nêu state này. | API #101 không định nghĩa partial marker, metric-level status hoặc lỗi từng phần; không thể suy ra card nào hidden/failed. | `OPEN / BLOCKER`. |
| `No data` | Current count query has no matching rows. | #101 returns each count as `"0"` and the page displays it after validation. | Current source behavior; empty-result meaning is not separately approved. |
| `Authentication required` | API #03 login is handled by enclosing AdminLayout; #101 applies shared `ADMIN` guard. | Unauthenticated entry shows Admin login; #101 401 maps to session-expired copy. | Role guard is source-wired; report permission and live runtime remain open. |
| `Access denied` | #101 shared guard can return 403 for a non-Admin role. | Page shows permission-denied copy for 403. | Current source behavior; dedicated analytics permission remains unresolved. |
| `Error` | Malformed response, server error or other request failure. | Page shows safe error copy and retry; server locally maps invalid/reversed dates to 422. | Source-wired; 422 is absent from catalog and error policy remains open. |
| `Refreshing` | User selects a preset or activates refresh/retry. | Page sends #101 and disables period/refresh buttons while loading. | Implemented locally; date behavior remains `DERIVED`. |

### Điều hướng và dữ liệu

| Từ | Đến | Dữ liệu / điều kiện | Hiện trạng |
|---|---|---|---|
| Admin session → AD-01 | `/admin` | Role `ADMIN` validated from #03; profile is held in tab memory. #101 has a shared `ADMIN` role guard; separate report permission is unresolved. | Source route/page/layout and #101 caller exist locally; deployment unverified. |
| AD-01 → AD-02 | `/admin/users` | API #68 belongs to destination screen. | Angular `routerLink`; destination route exists. |
| AD-01 → AD-06 | `/admin/courses` | API #73 belongs to destination screen. | Angular `routerLink`; destination route exists. |
| AD-01 → AD-10 | `/admin/content/pending` | API #78 belongs to destination screen. | Angular `routerLink`; destination route exists. |
| AdminLayout → AD-24 | `/admin/reports/community-impact` | The “Báo cáo” item in the shared Admin menu; API #102 is a separate endpoint with date/segment fields. | Angular router link and destination route are declared; AD-24 report data remains unavailable because #102 is absent. |
| AC-38 summary → #102 | `GET /api/v1/admin/reports/community-impact` | AC-38 đặt #102 sau #101; không tự nối segment/query hoặc gộp metric. | Diagram/contract expected; API #102 chưa runtime. |
| AC-38 optional export → #103 / #18 | Endpoint #103, có thể theo dõi operation | Export là nhánh downstream; #103/#18 có discrepancy về operation/result contract. | Không khởi tạo từ AD-01 hiện tại. |

## 4. Luồng đọc (Read)
- Orchestration từ inventory: GET #101 với from/to; không tự bịa KPI từ bảng nếu BE chưa trả.
- Chi tiết current/source mapping: xem [API Integration](04-api-integration.md) và DD nguồn.

## 5. Luồng ghi (Write)
- Chỉ mô tả mutation được DD/API source nêu; không thêm endpoint hoặc side effect.
- Source trace: [AD-01](../../screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md)

## 6. Cache / concurrency / lifecycle
- Cache, race, cleanup, pagination: xem các section source bên dưới; nếu không có bằng chứng thì để `CẦN_XÁC_NHẬN`.

## 7. Data errors & security
- Theo error/security/source-status section của DD nguồn; không coi state trong mockup là runtime behavior.

## 8. Trace
[Events](02-events.md) · [API](04-api-integration.md) · [Rules](05-business-rules.md)
