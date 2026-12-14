# AD-25 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

> **T041 approved-policy update (2026-11-19):** Accepted formats are CSV/XLSX/PDF. Export targets an owner-only UUID Operation with `PENDING|SUCCEEDED|FAILED`; a completed artifact uses a signed URL valid for one hour. This supersedes older Draft-only statements for these choices. The #103 response field, export producer/poll mapping, filter serialization, artifact URL field, download endpoint/authorization and deployed runtime remain unresolved; no export or download caller is wired.

### Current Study Client/Server source — 2026-11-20

- `/admin/reports/export` is registered as `AD25Page` under the AdminLayout session gate. The page keeps format/scope/period selections local and leaves export/download disabled; it has no #103/#18 client caller.
- #103 has no Study Server route/worker. #18 has a current route and UUID validator, but its source only projects owner-scoped notification deliveries (`NOTIFICATION_DISPATCH`, `QUEUED|FAILED|SENT`); it does not query export Operations.
- T041 resolves allowed formats and the intended export Operation/status/link-lifetime policy only. It does not implement the producer, #103 response mapping, #18 export projection or artifact/download flow.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `AD-25-API-001` | #103 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `AD-25-API-002` | #18 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #103, #18
- Orchestration/data notes: #103 optional `filters`/`format` → 202; `ApiEnvelope<Report>` vs `Operation` conflict. Chỉ gọi #18 với ID/type được BE xác nhận; tải xuống chỉ theo approved result URL.
- BE/source status và gate: **D**; **DD BLOCKED; IMPLEMENTATION PARTIAL; RUNTIME NOT VERIFIED:** AD-25 route/page source-wired; #103 has no local handler/worker; current #18 source is notification-only and has no export mapping. Response, filter serialization, GET retry, report permission, producer/result, storage/download and AD-24 filter handoff remain unresolved.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: D. Đặc tả xử lý sự kiện và API — historical prototype/source snapshot (2026-11-08)

### D.1. Quy tắc chung

- Các mô tả dưới đây tách hành vi đang có trong HTML khỏi flow kỳ vọng. Tương tác EV-02…EV-04 chỉ thay đổi control native; EV-05 hiện bị hủy ngay tại form. Không có client API hoặc router để gọi.
- Không submit #103 cho đến khi filter serialization, format allowlist/default, Admin/report permission, GET acceptance semantics, response payload và retry/idempotency được phê duyệt. Catalog khai báo `filters?:string` và `format?:string`, không có request body; mọi request shape khác là ngoài bằng chứng.
- Nếu sau này #103 trả 202, đó chỉ là acceptance theo mã catalog `DESIGN_OPERATION_ACCEPTED`; không coi là export hoàn tất. Payload vẫn mâu thuẫn: endpoint row là `ApiEnvelope<Report>`, Operation tracking prose là `Operation`.
- Không gọi #18 cho đến khi #103 producer trả operation ID với kiểu được duyệt, owner/access rule, status/lifecycle và AC-38 edge thống nhất. Không chuyển ID int64/UUID, không tự tạo ID, không poll theo timer suy đoán.
- Không mở tải xuống chỉ vì progress đạt trạng thái terminal. Cần định nghĩa result schema, artifact ownership, URL/endpoint, authorization, expiry và cleanup. Các trạng thái `queued/processing/ready/failed/expired` của inventory và `queued/running/succeeded/failed/expired` của SH-07 chưa có mapping.

### D.2. Event xử lý

| Event | Trigger / input | Current behavior | API / expected boundary | Kết quả và lỗi |
|---|---|---|---|---|
| EV-01 — Initial display | Browser tải route candidate; không có input. | Static HTML hiển thị giá trị mặc định và placeholder. Không có request, auth check, query parse hoặc loading state. | Route `/admin/reports/export` chỉ là inventory candidate. Không có Study Web router; không gọi #103/#18 khi load theo source hiện tại. | Current state luôn là mockup ban đầu. Expected guard, query initialization, fetch/error states chưa được chốt. |
| EV-02 — Choose format | `change` trên #19/#20/#21. | Native radio group `file_format`: `csv` ban đầu; người dùng có thể chọn `xlsx` hoặc `pdf`. Không lưu ra URL/server. | #103 chỉ khai báo optional string `format`; enum, casing, MIME/extension, default, unsupported-value behavior và encoding chưa được phê duyệt. | Current: selected radio đổi cục bộ. Không có success/error hoặc validation handler. |
| EV-03 — Choose report scope | `change` trên #23/#24/#25. | Checkbox native `scope_course`, `scope_learner` checked; `scope_impact` unchecked. HTML không đặt explicit `value` cho các checkbox. | #103 `filters?:string` không định nghĩa cấu trúc/serialization; không có mapping đến #102 `from/to/segment` hay report datasets. Min/max scope selection và empty selection behavior chưa rõ. | Current: checked state đổi cục bộ. Không thể suy ra API filter từ tên hoặc nhãn checkbox. |
| EV-04 — Choose period | `change` trên #27/#28/#29. | Radio native `time_range`: `month` ban đầu; `week`/`custom` lựa chọn được. `custom` không có date controls; GMT+7 chỉ là text. | API #102 date semantics và #103 filter mapping chưa xác định. Không tính ngày, timezone, inclusive/exclusive boundary hoặc `from/to` ở client theo suy đoán. | Current: radio đổi cục bộ. Không có validation/field phụ khi chọn custom. |
| EV-05 — Start export | Submit form qua #31; prototype chỉ có một nút submit. | Inline `onsubmit="event.preventDefault();"` hủy submit mặc định và không gọi handler khác. Không có spinner, disable, request, Operation ID, progress, toast hoặc error state. | Candidate #103: `GET /api/v1/admin/reports/community-impact/export`; Bearer JWT/Admin; optional `filters`, `format`; no body; 202 `DESIGN_OPERATION_ACCEPTED`; catalog errors 401/403/503/500. Không tự thêm 400/422. Request filter values và success envelope chưa được chọn. | Current: nội dung và panel không đổi. Expected errors/auth/queue failure/repeat-submit response UX cần được chốt. GET retry có thể tạo job trùng; không tự retry. |
| EV-06 — Download artifact | Click #37. | Button `disabled` and `aria-disabled="true"`, không có href, result URL hay click listener. | Không có download endpoint trong inventory/#103. Cần approved operation result/ExportAsset mapping, download auth, URL lifetime, response MIME/filename, cache behavior, checksum rule và retention. | Current: không thể kích hoạt. Expected hidden/disabled/enabled condition và expired/error recovery chưa được duyệt. |
| EV-07 — Open SH-07 | Click/activate #38 khi có Operation ID. | #38 là static callout không phải anchor/button; không có operation ID. | Inventory chỉ nói gọi #18 khi BE xác nhận `operation_id`. #18 row path dùng int64; shared schema/AC diagram dùng UUID; access rule cũng conflict. AC-38 operation-status node chưa nối vào export branch. | Không có navigation/poll hiện hành. Expected route `/operations/:operationId` và khi nào mở SH-07 cần edge, ID type, owner/access và status mapping đã duyệt. |
| EV-08 — Return to AD-24 | Click #10. | Anchor có `href="#"`; không về AD-24 và không giữ query/filter state. | Inventory liên kết AD-24; AD-24 DD muốn giữ filter URL nhưng CTA hiện không gửi query. Query key/serialization/precedence chưa thống nhất. | Current: không có điều hướng ứng dụng. Expected return target và filter restoration chưa được duyệt. |
| EV-09 — Shell/footer navigation | Click nav/breadcrumb/footer (#2, #4, #6, #8, #44–#46). | Anchors là `#`; notification button không có listener. | Screen APIs #103/#18 không định nghĩa shell destinations, notification feed hoặc profile endpoint. Route ownership thuộc shell/router design. | Current: no-op/anchor behavior. Do not create routes or API calls from labels alone. |

### D.3. Error handling và request sequencing

API catalog là design contract, không phải source đang chạy. Nếu #103 sau này được wire, DD implementation phải theo response/error envelope đã thống nhất và giữ `traceId` nếu response đó có field theo API convention. Hiện không đủ bằng chứng để chỉ định field-level errors, message text, retry button hay HTTP-to-state mapping cho export. Catalog chưa liệt kê 400/422; không tự thêm.

Không có request sequence hiện hành. Candidate sequence từ thiết kế chỉ có thể là `#103 acceptance → [conditional #18 status lookup] → [approved artifact retrieval]`; dấu ngoặc biểu thị phụ thuộc chưa đóng. AC-38 không nối #18 vào sequence export, và inventory chỉ kỳ vọng poll khi operation ID đã được xác nhận. Không gọi song song, poll nền, retry hoặc download qua một URL tự suy diễn.

### Trích từ DD nguồn: Expected flow theo inventory, AC-38 and API design

1. An Admin with approved report/analytics access reaches candidate `/admin/reports/export`, optionally from AD-24. Inventory expects filters to be retained, but neither screen has an approved query/state-transfer format.
2. The user chooses one file format, one or more report scopes, and a period preset in the prototype. API #103 declares only optional string query fields `filters` and `format`; it does not define how these controls map to them. The custom period option has no date inputs in the screenshot.
3. If API #103 contract is finalized, its direct row specifies `GET /api/v1/admin/reports/community-impact/export`, Bearer JWT/Admin, optional `filters?:string`, `format?:string`, no body, HTTP 202 `DESIGN_OPERATION_ACCEPTED`, and 401/403/503/500. It does not declare 400/422 for unsupported values.
4. At HTTP 202, response mapping is unresolved: the endpoint row specifies `ApiEnvelope<Report>`, while the same catalog's Operation-tracking paragraph specifies `data:Operation`. The #103 API DD records both and proposes Operation only as `DERIVED`.
5. AC-38 describes generating CSV/XLSX/PDF or an export job, temporary file storage if generated server-side, and showing the report/download result. It does not define a queue, worker, storage provider, accepted status state machine or download lifecycle.
6. The inventory conditionally expects GET #18/SH-07 when a confirmed operation ID exists. The #18 catalog row uses `int64`, while reusable Operation schema and AC use UUID; owner-only versus owner/Admin access and per-kind result are also unresolved. AC-38 contains an operation status node but no edge connects it to its export branch.
7. A completed export could expose an `ExportAsset` candidate, but reusable Operation currently says `result?:Payment`; download URL, authorization, expiry and cleanup are not agreed. Do not enable Download or route to SH-07 until these contracts are approved.
8. The user may return to AD-24, but the current back anchor is `#`; whether the effective filter set survives the round trip is open.

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/05_admin/AD-25_xuat-bao-cao-va-theo-doi-tien-trinh/AD-25.md)

### Current Study source extension — 2026-12-14

| Step | Current local contract | Evidence boundary |
|---|---|---|
| #103 request | `GET /api/v1/admin/reports/community-impact/export?filters=<URL-encoded JSON>&format=<CSV\|XLSX\|PDF>`; omitted format defaults to CSV; filters accept `from`, `to` and optional `segment`. | API source validates ADMIN before parsing and commits the durable queued Operation before HTTP 202. Executable source resolves the catalog `Report` versus `Operation` conflict as `DERIVED`. |
| #18 poll | `GET /api/v1/operations/{UUID}`; owner match is required for export Operations. | Source returns the per-kind export Operation and a fresh signed `ExportAsset` while stored bytes remain. Expired bytes have no URL; signing failure returns 503. |
| Worker/storage | Worker builds bounded CSV/XLSX/PDF, records private asset metadata/checksum, retries failures and deletes artifacts after 24 hours. | Source and fake-storage tests only; no configured object store, worker process, live DB or cleanup schedule has been exercised here. |
| Client result | AD-25 checks the response envelope, UUID, kind, terminal state, result format, expiry and URL protocol before enabling the download. | Angular test doubles only; no authenticated Chrome session or real signed URL has been observed. |

**DISCREPANCY:** The API #103 endpoint row says `ApiEnvelope<Report>` while the Operation tracking prose and executable source use `ApiEnvelope<Operation>`. Current client/server source follows Operation. T041's one-hour link target also differs from the source's 300-second signed URL.
