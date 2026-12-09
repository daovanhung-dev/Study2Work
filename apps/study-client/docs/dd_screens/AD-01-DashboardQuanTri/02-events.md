# AD-01 — Events (đặc tả xử lý)

> **Current source note (2026-12-05):** `/admin` renders `AD01Page` after the in-memory Admin session check. The page calls #101 on entry, preset selection and refresh; the controls are disabled only while a request is loading. Three shortcut cards use Angular routes, and the AdminLayout menu routes “Báo cáo” to AD-24. KPI/date policy and report-specific permission remain unapproved. Prototype-only DOM timers and `href="#"` links are historical behavior.

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `AD-01-EV-001` | `Source heading` / EV-01 — Khởi tạo dashboard / tải KPI | See source event detail below |
| `AD-01-EV-002` | `Source heading` / EV-02 — Chọn khoảng ngày | See source event detail below |
| `AD-01-EV-003` | `Source heading` / EV-03 — Làm mới số liệu | See source event detail below |
| `AD-01-EV-004` | `Source heading` / EV-04 — Header navigation | See source event detail below |
| `AD-01-EV-005` | `Source heading` / EV-05 — Notifications | See source event detail below |
| `AD-01-EV-006` | `Source heading` / EV-06 — Quick-link cards | See source event detail below |
| `AD-01-EV-007` | `Source heading` / EV-07 — Xem nhật ký kiểm toán | See source event detail below |
| `AD-01-EV-008` | `Source heading` / EV-08 — Footer links | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Alias không chứng minh event runtime.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: D. Đặc tả sự kiện

### EV-01 — Khởi tạo dashboard / tải KPI

| Thuộc tính | Đặc tả |
|---|---|
| Trigger / điều kiện | Current `/admin` route loads `AD01Page` after the enclosing Admin session accepts role `ADMIN`; page load starts the summary request. Deployment/runtime acceptance is unverified, and report-specific permission remains open. |
| Input | Current client sends `from` and `to` as inclusive dates from the selected `today`/`last7`/`last30` preset, plus the Admin Bearer header; no body/path. Server #101 also accepts either bound or neither. Preset/default semantics remain `DERIVED`. |
| API | Expected #101 `GET /api/v1/admin/reports/summary`; local client and Study Server route are source-wired. Catalog response is HTTP 200 `ApiEnvelope<Report>` with catalog errors; current source also maps invalid/reversed date input to 422, which is absent from the catalog. |
| Xử lý theo thứ tự | Current page calls `loadReport()` on init, period selection and refresh; the service sends both bounds through `AdminApiService`. The server applies the shared `ADMIN` role guard, normalizes dates, runs four independent `COUNT(*)` queries, and returns the summary envelope. The page validates the period, four keys, decimal-string values and `generated_at`, then renders returned labels/counts. Metric and date policy are not approved. |
| Thành công | Current UI displays the response period and four created-record counts in ready state. The source does not establish that these counts match the four Stitch KPI meanings; mapping remains open. |
| Lỗi/biên | Current page maps 401/403 to session/permission copy, malformed response and other failures to safe error copy, and offers retry. The server maps invalid/reversed dates to 422 `DESIGN_VALIDATION_ERROR`; catalog omits 422. Partial metric, timeout policy, cache and retry semantics remain unspecified. |
| Side effect | Current #101 performs read-only queries and does not commit or update `report_snapshots`; local focused tests cover read-only behavior. Live database effects are unverified. |

### EV-02 — Chọn khoảng ngày

- **Trigger/current:** click “Hôm nay”, “7 ngày qua” hoặc “30 ngày qua”; buttons are active outside loading and disabled while a request is pending.
- **Expected input:** date bounds `from`/`to` kiểu `date`. Không có timezone, inclusive/exclusive, default window hay quy tắc chỉ truyền một đầu mút được phê duyệt.
- **Current processing/output:** `selectPeriod()` records the preset, computes inclusive Vietnam-calendar `from`/`to` bounds and reloads #101. Current default is `last30`; default, timezone and boundary are implementation behavior only and remain unapproved. The selected period is component state, not URL state.

### EV-03 — Làm mới số liệu

- **Trigger:** click “Làm mới số liệu” or retry after an error while the page is not loading.
- **Input:** the currently selected preset; `loadReport()` recomputes its date bounds.
- **Current processing/result:** the page cancels a pending request, enters loading state, sends #101 again, then renders the validated result or safe error state. Refresh and period buttons are disabled while loading. The prototype's 700 ms icon-only timer is historical.

### EV-04 — Header navigation

- **Trigger:** click a primary Admin navigation item in the enclosing `AdminLayout`.
- **Current input/processing:** `AdminLayout` uses Angular router links for the overview, users, courses, moderation and report destinations; “Báo cáo” points to `/admin/reports/community-impact` (AD-24). Those routes are declared in `adminRoutes`.
- **Current result:** router navigation changes the Admin child page. The old `href="#"` anchors belong to the historical Stitch prototype; this menu is not an AD-01 page event and does not call #101.

### EV-05 — Notifications

- **Trigger:** click button `aria-label="Notifications"`.
- **Current processing/result:** button không có listener, badge đỏ là tĩnh; không có request, menu hay destination. Target/API chưa được xác định.

### EV-06 — Quick-link cards

- **Trigger:** click one of the three AD-01 shortcut cards.
- **Input/current output:** current cards use Angular `routerLink` to `/admin/users`, `/admin/courses` and `/admin/content/pending` (AD-02, AD-06 and AD-10); each destination is present in `adminRoutes`.
- **API/data:** navigation itself does not send a request; API calls belong to the destination page, not AD-01.

### EV-07 — Xem nhật ký kiểm toán

- **Trigger/current:** nút có `disabled`; click không được kích hoạt.
- **Input/API/result:** không có request hoặc chuyển trạng thái. Cần audit-list endpoint, permission, filter, empty/error rules và route đích trước khi enable.

### EV-08 — Footer links

- **Trigger/current:** click privacy, RBAC standards hoặc technical support.
- **Historical prototype behavior:** các footer anchor có `href="#"` và chỉ điều hướng fragment; chúng are not current AD-01 Angular actions. Footer content/destinations remain outside the current screen source.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
