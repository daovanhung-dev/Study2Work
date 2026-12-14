# ST-24 — API Integration

## IT category implementation update (2026-12-14)

API #20 course options now include optional nullable `category:{id,name,slug}`; ST-24 displays the category beside each enrolled-course name and labels null/omitted records as unclassified. The discussion create request still submits the existing course ID and text fields.

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## Current caller status — 2026-12-05

ST-24 calls #20 for the enrolled-course picker, #40 with current text fields
`course_id`, `title`, and string `content`, then #39 to refresh. #40 checks
ACTIVE enrollment and returns a one-item discussion page; the client validates
it before refresh/navigation. The current catalog, client and backend all use
`content:string`, matching the reusable `Discussion` schema and DDL `TEXT`.
The older AC-19 diagram's `int64` notation remains a source discrepancy.
Current source is in
`ST24/pages` and `ST24/data-access`, plus Study Server APIs #20/#39/#40. The
design-time excerpts below predate that source. On #20, ST-24 recovers an
empty out-of-range page and detects count/list cardinality mismatches; it
preserves returned options, suppresses false empty/stale pagination claims,
and offers retry. #40 revalidates ACTIVE enrollment on submit.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `ST-24-API-001` | #40 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `ST-24-API-002` | #39 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `ST-24-API-003` | #20 | See source contract excerpt | Course picker source event | Student Bearer |

## 2. Contract / source detail

- API refs trong inventory: #40, #39
- Orchestration/data notes: POST #40 with string title/content → refresh #39; no numeric content conversion.
- BE/source status và gate: #20/#39/#40 `SOURCE_WIRED`; catalog/client/server #40 content is `string`. The older AC-19 diagram still says `int64`; mutation idempotency/recovery and Stitch-only fields remain open.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: A.2. Expected behavior — inventory, AC và API catalog

- Inventory ST-24 yêu cầu soạn title/body, chọn course đã ghi danh, lưu và quay về danh sách; inventory chỉ rõ API #40/#39 và state `draft/invalid/submitting/created`.
- F07 xác định ST-23 #39 → ST-24 #40; nhánh trả lời riêng là ST-25 #42 → #41 → reload #42. Không tạo autosave mutation.
- AC-19 xác định actor Student, precondition đăng nhập + có quyền course discussion, và postcondition topic/comment được tạo, thread cập nhật. Activity diagram có GET #39 trước nhánh quyết định tạo topic hay trả lời; create branch gọi POST #40 rồi thao tác `INSERT Discussion`.
- Current catalog #40 declares `POST /api/v1/discussions`; Student Bearer; body `course_id:int64!`, `title:string!`, `content:string!`; response `ApiEnvelope<Page<Discussion>>`; success HTTP 201 and the existing 401/403/422/500 codes. The older AC-19 diagram still says `content:int64`.
- API #40 DD remains `Draft — Needs Confirmation`. The current text editor/client/server use `content:string` with no numeric conversion. Response `Discussion.title` has no physical source. Enrollment ACTIVE, topic ACTIVE, timestamps, author/comments, transaction and one-item Page remain DERIVED proposals.

### Trích từ DD nguồn: A.4. API #40 contract được giữ nguyên và giới hạn

| Thuộc tính | Catalog | Trạng thái hiện tại / giới hạn |
|---|---|---|
| Method / endpoint | `POST /api/v1/discussions` | Current #40 route/view/validator/query/model source and ST-24 caller are present; deployed runtime is unverified. |
| Authentication / role | Bearer JWT; Student | Current route uses Student authentication and derives actor identity from the session; no `user_id` is accepted from the form/body. |
| Path / query | Không có | Không thêm path/query field. |
| Request body | `course_id:int64!`, `title:string!`, `content:string!` | Matches the current text editor/client/server. No `lesson_id`, `tags`, files or author field is accepted. |
| Success | HTTP 201 `DESIGN_RESOURCE_CREATED`; `ApiEnvelope<Page<Discussion>>` | Current source returns one created discussion with page metadata; the client validates returned ID/course/title/content before refresh. Focused tests and deployed runtime were not run/verified. |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 422 `DESIGN_VALIDATION_ERROR`; 500 `DESIGN_INTERNAL_ERROR` | Không thêm 404/409/503 hoặc business code mới. Network/timeout là transport failure, không phải catalog code. |
| Side effect | Catalog/AC mong muốn tạo topic | Current #40 source inserts the discussion after validation; physical `title` column, live DB and deployed runtime remain unverified. |

**Contract gaps của API #40:** (1) older AC-19 diagram `content:int64` differs from the current string contract and needs owner confirmation; (2) `title` has no physical column; (3) response `Page<Discussion>` has no page input; (4) course participation predicate; (5) new-topic status/visibility; (6) timestamps and transaction; (7) course/user FK nullability; (8) author and comments projection. The confirmed catalog/client/server content-type mismatch is resolved.

### Trích từ DD nguồn: A.6. Nguồn truy vết

- [Inventory ST-24/F07](../../list_screen.md); [PNG nguồn](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/screen.png), [HTML nguồn](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/code.html), [marker map](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers.json), [overlay](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers_overlay.svg), [plan](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_PLAN.md).
- [API catalog #39–#42](../../../../../docs/lists/list_api.md); [API #39](../../../../study-server/docs/dd/39_discussions/02_Overview.md); API #40 [overview](../../../../study-server/docs/dd/40_discussions_create/02_Overview.md), [request](../../../../study-server/docs/dd/40_discussions_create/03_Request.md), [response](../../../../study-server/docs/dd/40_discussions_create/04_Response.md), [mapping](../../../../study-server/docs/dd/40_discussions_create/05_Data_Mapping.md), [errors](../../../../study-server/docs/dd/40_discussions_create/06_Error.md), [open questions](../../../../study-server/docs/dd/40_discussions_create/OPEN_QUESTIONS.md).
- [AC/API index](../../../../study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md), [AC activity diagram](../../../../study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio), [DB guide](../../../../study-server/docs/diagrams/DB_UNICA_TABLES.md), [checked-in DDL](../../../../../infra/postgres/study-server/DB.sql).
- [Current declared routes](../../../../../.agents/server-study/apis/declared-routes.md), [Study Web design target](../../../../../.agents/web-study/design.md), [previous ST-23 DD](../../screen_stitch/03_student/ST-23_danh-sach-thao-luan/ST-23.md).

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24.md)
