# SH-07 — Theo dõi tác vụ bất đồng bộ · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `SH-07` |
| Module | Shared / Auth / System |
| Current source route | `/operations/00000000-0000-4000-8000-000000000001` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Published — đối chiếu với Study Web source; không còn blocker thiết kế/API/nghiệp vụ trong phạm vi DD. |
| Source / implementation status | Notification-only UUID/owner lookup via #18 and manual refresh are source-wired. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Current implementation | Validates UUID, loads owner-bound notification status for Student/Mentor/Admin sessions, exposes manual refresh, and avoids delivery claims; focused tests pass. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [SH-07.md](../../screen_stitch/01_shared_auth_system/SH-07_theo-doi-tac-vu-bat-dong-bo/SH-07.md), [SH-07_PLAN.md](../../screen_stitch/01_shared_auth_system/SH-07_theo-doi-tac-vu-bat-dong-bo/SH-07_PLAN.md), [SH-07_markers.json](../../screen_stitch/01_shared_auth_system/SH-07_theo-doi-tac-vu-bat-dong-bo/SH-07_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/01_shared_auth_system/SH-07_theo-doi-tac-vu-bat-dong-bo/code.html) in `screen_stitch`; retained as the design source. |

## Current source reconciliation — 2026-12-20

The current source behavior below is authoritative for publication scope. Historical snapshots later in the package are retained only as evidence and are superseded where they differ.

- The current screen scope is notification dispatch only: UUID operation route, authenticated owner-bound #18 lookup, one request on route entry and explicit manual refresh, with no polling.
- The accepted source model is `NOTIFICATION_DISPATCH` with `QUEUED`, `FAILED`, or `SENT`. Generic payment and export operation kinds are outside this DD scope.
- The notification-only client/API mapping is source-wired. API/provider delivery and live runtime remain NOT VERIFIED.
- Publication decision: no open design, API or business decision remains within this screen scope.

## 1. Mục tiêu & phạm vi
- Mục tiêu: Hiển thị trạng thái backend của notification dispatch đã được chấp nhận.
- In-scope: Notification tracking only through current API #18 UUID, owner-bound contract, current statuses and approved producers.
- Out-of-scope: Payment/export results, generic operation lifecycle, polling, automatic retry and delivery-provider behavior.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-12,AC-25,AC-36,AC-38 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Dùng lại trạng thái job thanh toán/gửi thông báo/export theo ownership. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #18; producer handoffs #63 and #93; Admin explicit recipient list #68
- Liên kết màn hình dự kiến: [ST-07](../ST-07-KetQuaDangKyKhoaHoc/00-overview.md), [ME-15](../ME-15-TheoDoiGuiThongBao/00-overview.md), [AD-21](../AD-21-SuaKiemSoatDoTrangThaiThongBao/00-overview.md), [AD-25](../AD-25-XuatBaoCaoVaTheoDoiTienTrinh/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | queued/running/succeeded/failed/expired |
| Current source | SH07 page/service/model and current API #18 | UUID validation, role session selection, initial GET, manual refresh, queue/failure/sent mapping and private not-found/error states are source-wired; runtime not verified. |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: ME-14/#63 và AD-20/#93 trả UUID đã được kiểm tra; SH-07 gọi #18, nhận `NOTIFICATION_DISPATCH` cùng `QUEUED`/`FAILED`/`SENT`, và chỉ tải lại khi người dùng bấm. Queue có nghĩa là đã tiếp nhận, không xác nhận đã gửi.
- Priority: P2; generic operation types and provider delivery are outside this screen's approved scope.

## 6. Open questions / Change log
- Generic API #18 lifecycle/result/retention questions remain open outside the approved notification-only screen scope.
- 2026-11-21 — Reconciled SH-07 to the approved notification-only API #18 slice, wired API and producer handoffs, and verified focused tests; browser/live runtime remains unverified.

## Trạng thái và ranh giới bằng chứng

# SH-07 — Theo dõi tác vụ bất đồng bộ

> **DD status:** notification-only scope approved and source-wired · **Implementation:** complete for #63/#93 handoffs and #18 status reads · **Runtime:** `RUNTIME NOT VERIFIED`.

> Các block/source analysis bên dưới là bản DD trước khi scope được giới hạn ngày 2026-11-21. Chúng tiếp tục là lịch sử cho generic payment/export lifecycle; không mô tả trạng thái hiện tại của SH-07 notification flow.

## Historical source snapshot — superseded where it conflicts with current source reconciliation

### Trích từ DD nguồn: 1. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | SH-07 — Theo dõi tác vụ bất đồng bộ |
| Loại surface | Panel dùng chung, theo inventory. HTML hiện dựng thành một trang dài; đây là design artifact. |
| Mục tiêu | Hiển thị trạng thái do backend xác nhận cho một operation đã được chấp nhận. SH-07 không tạo operation, không suy ra kết quả từ thời gian chờ và không khẳng định giao dịch/gửi/xuất đã xong khi chưa có response tương ứng. |
| Actor dự kiến | Student, Mentor hoặc Admin; API #18 requires the caller to own the notification operation. |
| Route | `/operations/:operationId` is registered to `SH07Page`; producer #63/#93 handoffs supply the validated UUID. |
| Input | UUID from the successful producer response; invalid UUID is rejected before the API request. |
| API | Client descriptor `API_018` is WIRED. Current API #18 source returns notification operations only and owner-binds lookup; SH-07 does not implement generic payment/export results. |
| Màn hình liên kết | ME-14 and AD-20 send accepted notification operations to SH-07; a safe in-app return route is carried in router state. |
| Side effect | Owner-bound read only; no write, polling, result download, or delivery-provider side effect. |
| Trạng thái tài liệu | Notification-only screen flow is source-backed; the broad generic Operation contract remains unpublished outside this screen scope. |
