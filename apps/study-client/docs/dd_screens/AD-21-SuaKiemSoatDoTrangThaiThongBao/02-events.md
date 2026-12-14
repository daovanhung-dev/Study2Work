# AD-21 — Events (đặc tả xử lý)

> **Current source update (2026-12-14):** #96 status load remains read-only for aggregate data; #94 title/content editing and explicitly confirmed #95 deletion are source-wired for locally QUEUED notifications. Server eligibility remains authoritative; 422 and unknown writes require a fresh #96 read. SH-07/#18 stays disabled because its ID/owner/result mapping is unresolved.

> **Historical source update (2026-11-20):** Before AD-21 rendered #96, edit/delete controls and SH-07 handoff were blocked.

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `AD-21-EV-001` | `Source heading` / `EV-01` — Initial route/load và status read | See source event detail below |
| `AD-21-EV-002` | `Source heading` / `EV-02` — Shell navigation và breadcrumb | See source event detail below |
| `AD-21-EV-003` | `Source heading` / `EV-03` — Mở Notifications từ header | See source event detail below |
| `AD-21-EV-004` | `Source heading` / `EV-04` — Quay lại AD-19 | See source event detail below |
| `AD-21-EV-005` | `Source heading` / `EV-05` — Cập nhật bản nháp (#94) | See source event detail below |
| `AD-21-EV-006` | `Source heading` / `EV-06` — Hủy bỏ phát hành / DELETE #95 | See source event detail below |
| `AD-21-EV-007` | `Source heading` / `EV-07` — Handoff SH-07 / API #18 | See source event detail below |
| `AD-21-EV-008` | `Source heading` / `EV-08` — Footer policy/support links | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Alias không chứng minh event runtime.
>
> Các event dưới đây mô tả Stitch artifact trừ nơi có ghi rõ current Angular source. Current source route/page/#96 behavior được tóm tắt tại EV-01; HTML Stitch vẫn là static asset.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: D. Đặc tả sự kiện

### `EV-01` — Initial route/load và status read

- **Element / loại:** #14/#20/#22, route load; `Load`.
- **Điều kiện:** Angular route `/admin/notifications/:notificationId` đã đăng ký. Current page gọi #96 only when the complete raw route ID passes positive signed-int64 validation; missing/invalid IDs stop locally. Stitch prototype tĩnh vẫn không có router hoặc ID hợp lệ.
- **Input:** API catalog path `notification_id:int64!`; Bearer JWT. Không query/body. Không dùng `operation_id` thay `notification_id`.
- **Quy trình:** (1) nhận route param; (2) không tự cấp ID; kiểm tra theo type đã được route contract chốt; (3) kiểm tra auth/authorization ở server, giữ khác biệt AC permission với local role `ADMIN`; (4) nếu source/contract được duyệt, gọi một lần `GET /api/v1/admin/notifications/{notification_id}/status` (#96); (5) parse status/envelope; direct success 200 `DESIGN_RESOURCE_RETRIEVED`, `ApiEnvelope<Notification>`; (6) validate `data` rồi map chỉ các field có trong response; (7) hiển thị trạng thái loading/success/error theo UI contract khi được chốt; (8) không poll #18 hoặc gọi provider.
- **Current local #96:** auth guard `ADMIN` runs before path parsing; positive signed-int64 lookup; malformed/out-of-range ID → 404. Query reads `notifications` with aggregated `notification_deliveries`; no notification/no deliveries → 404. Status precedence is any `QUEUED`, else any `FAILED`, else all `SENT`. Response has id/title/content/channels/status/created_at, no recipient/count/per-channel/scheduled_at/read_at. Read-only; no commit.
- **Errors / giới hạn:** Catalog #96 chỉ có 401 `DESIGN_AUTHENTICATION_REQUIRED`, 403 `DESIGN_ACCESS_DENIED`, 404 `DESIGN_RESOURCE_NOT_FOUND`, 500 `DESIGN_INTERNAL_ERROR`. Invalid route IDs are rejected locally before HTTP; API 422 is not added. Retry/timeout/cache chưa có contract. Do not claim `SENT=delivered`.
- **Current Study Web source:** `AD21Page` reads the route param through `adminRouteState`, validates positive signed-int64 before GET #96, and skips HTTP for invalid IDs. The client renders only returned aggregate fields. #94/#95 controls unlock only for a JavaScript-safe ID and aggregate `QUEUED`; the server rechecks every delivery. Per-channel progress and provider state stay unavailable.
- **Kết quả:** Current page render các field có trong #96; recipient, delivery counts/per-channel status, schedule và Operation ID tiếp tục unavailable. Runtime/deployment chưa xác minh; target lifecycle mapping vẫn cần owner approval.

### `EV-02` — Shell navigation và breadcrumb

- **Element / loại:** #2–#6 anchors và #10–#12 breadcrumb text; `Click` nếu có.
- **Điều kiện / input:** Không có route target hay state payload.
- **Current xử lý:** Các nav anchor `href="#"` dẫn fragment rỗng; breadcrumb là text/span. Không có router listener.
- **Kết quả / lỗi:** Không chuyển tới màn hình Study route đã xác nhận; không có API. Nếu app được xây dựng, route map phải được xác định ngoài artifact này.

### `EV-03` — Mở Notifications từ header

- **Element / loại:** #8 button; `Click`.
- **Điều kiện / input:** Button không disabled, accessible label `Notifications`; unread dot là static.
- **Current xử lý:** Không có click handler, destination, menu/modal hoặc API. Không cập nhật dot/count.
- **Kết quả:** Không có kết quả nghiệp vụ; không mô tả nó như notifications inbox.

### `EV-04` — Quay lại AD-19

- **Element / loại:** #13 anchor styled as button; `Click`.
- **Điều kiện / input:** Không yêu cầu ID ở markup. Không có query/filter/scroll state được truyền.
- **Current xử lý:** `href="#"`, không dùng router/back API; anchor chỉ điều hướng fragment rỗng.
- **Kết quả:** AD-19 không được mở bởi current source. Future return route và giữ filter/context cần contract; không tạo `returnTo` hay payload giả định.

### `EV-05` — Cập nhật bản nháp (#94)

- **Element / loại:** #33 button; `Click`/`Submit` trong thiết kế.
- **Điều kiện / input hiện có:** Angular source enables title/content editing only after #96 loaded aggregate status `QUEUED` and a safe notification ID. The direct contract remains body-less; the local request shape is a DERIVED default.
- **Direct API contract:** `PUT /api/v1/admin/notifications/{notification_id}`; Bearer JWT/Admin; path int64; catalog không khai báo body/query; success 200 `DESIGN_RESOURCE_UPDATED`, `ApiEnvelope<Notification>`; errors 401/403/404/422/500.
- **Current local fallback (DERIVED):** (1) guard `ADMIN` trước validation/DB; (2) validate positive int64 cùng JSON strict `{title, content}`, title max 200 và không blank; (3) lock parent rồi delivery rows theo channel; (4) yêu cầu ≥1 delivery và tất cả `QUEUED`, nếu không trả 422 `DESIGN_VALIDATION_ERROR` / `NOTIFICATION_NOT_EDITABLE`; (5) update chỉ `notifications.title/content`; (6) validate Notification response, gồm channels/status `QUEUED`; (7) commit rồi trả 200. Errors additionally 404 missing, 500 query/projection/commit; rollback khi lỗi DB/mapping.
- **Current Study Web source:** The edit action prefills title/content from #96 and sends only `{title, content}` to #94. The client validates the returned `DESIGN_RESOURCE_UPDATED` projection and updates displayed values. A 422 preserves the draft and locks resubmission until a fresh #96 read; a network/5xx result locks all writes until reconciliation.
- **Discrepancy:** The direct catalog is path-only. Body, field rules and queued-only edit gating remain DERIVED; local aggregate `QUEUED` is not equivalent to `draft` or `scheduled`.

### `EV-06` — Hủy bỏ phát hành / DELETE #95

- **Element / loại:** #39 button; `Click`/confirmation dự kiến nhưng không có dialog trong prototype.
- **Điều kiện / input hiện có:** Angular exposes a separate confirmation panel with explicit acknowledgment after a safe ID and aggregate `QUEUED` response. The server remains authoritative about every delivery status.
- **Direct API contract:** `DELETE /api/v1/admin/notifications/{notification_id}`; Bearer JWT/Admin; path int64, không body/query; success 200 `DESIGN_RESOURCE_DELETED`, `ApiEnvelope<DeleteResult>`; errors 401/403/404/422/500.
- **Current local fallback (DERIVED):** (1) guard `ADMIN`; (2) validate positive int64; (3) lock parent trước delivery rows; (4) chỉ tiếp tục khi ≥1 delivery và mọi status là `QUEUED`, nếu không 422 `NOTIFICATION_NOT_CANCELLABLE`; (5) delete đúng parent row; candidate DDL cascade delivery rows; (6) validate `{id, status:"deleted", deleted_at}`; (7) commit và trả envelope. Missing/repeat delete → 404; DB/mapping/commit failure → safe 500 và rollback.
- **Current Study Web source:** After acknowledgment, the client sends one bodyless DELETE #95 and validates `DESIGN_RESOURCE_DELETED`. A 422 closes confirmation and requires #96 reload. Network/5xx locks further writes until #96 reconciliation; a follow-up 404 confirms the row is absent.
- **Tác động / blocker:** AC-36 describes DELETE/mark cancelled, but local #95 physically deletes a legacy notification row and has no verified scheduler/worker/provider stop handshake. Client copy calls this “xóa”, not “hủy gửi”. Delete-vs-soft-delete/cancel, retention and race behavior remain unapproved; fake-DB tests do not prove live worker coordination.

### `EV-07` — Handoff SH-07 / API #18

- **Element / loại:** #21/#42/#43; `Click`/navigation được dự kiến.
- **Điều kiện / input:** Nút disabled; Operation ID đang “Chưa liên kết”. Không suy Operation ID từ notification ID.
- **Expected API #18:** `GET /api/v1/operations/{operation_id}`, Bearer JWT, catalog success 200 `DESIGN_OPERATION_RETRIEVED`, `ApiEnvelope<Operation>`, errors 401/403/404/500. Inventory yêu cầu chỉ gọi khi producer cấp ID và dừng theo approved terminal state.
- **Current evidence:** Study #18 route/module/query and 8 fake-DB HTTP tests exist. Local handler parses UUID, permits STUDENT/MENTOR/ADMIN, owner-binds to sender and projects notification dispatch rows; API catalog path says `int64`, and generic Operation storage/lifecycle is unresolved. AD-20 #93 source emits derived UUID `meta.operation_id`; #96 returns no Operation ID.
- **Kết quả:** AD-21 does not navigate or poll: its button is disabled and no client handoff/poller is wired. SH-07 remains blocked by the unresolved ID/owner/result/producer contract.

### `EV-08` — Footer policy/support links

- **Element / loại:** #45–#47 anchors; `Click`.
- **Input / current processing:** Ba anchor đều `href="#"`; không có URLs, router, dialog hay API.
- **Kết quả:** Không mở destination. Không suy ra policy/RBAC/support screens từ text label.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
