# ST-24 — Tạo câu hỏi / chủ đề · Tổng quan

## Current source implementation — 2026-12-05

- Route `/student/discussions/new` is registered under the authenticated Student route group. #20 supplies ACTIVE-enrollment course options; #40 creates with `course_id`, `title`, and string `content`; #39 refreshes the list before returning to ST-23. The current API catalog, reusable `Discussion` schema, client/server models and DDL all agree on text `content:string`/`TEXT`.
- Current #40 checks Student identity and ACTIVE enrollment and returns a one-item discussion page. The client validates the returned item and prevents blind resubmission after an ambiguous result; the server has no idempotency key.
- `courseId` query changes update preselection only when the course is present in the validated ACTIVE #20 page. ST-24 reuses the shared #20 page guard; its #39 refresh accepts current page metadata without assuming the separate COUNT and LIST reads have identical cardinality. A non-success POST envelope or unrecognized transport status is held as an unknown outcome to prevent blind replay.
- #20 reads its count and rows separately. If a valid ACTIVE-course response is empty beyond `max(total_pages, 1)`, the page now refetches the last valid page (page 1 when total is zero) with the same `status=ACTIVE` query. In-range empty pages remain unchanged.
- For an accepted #20 page, ST-24 compares returned row count with COUNT-derived expected rows. A mismatch preserves any returned course options, suppresses false empty copy and potentially stale pagination, and offers the existing retry path; #40 still revalidates ACTIVE enrollment.
- The page does not implement Stitch-only lesson/module selection, tags, rich-text/preview, log uploads, or SLA claims because #40 and the current source contracts do not provide them. The historical source snapshot below predates current route/API source.

| Trường | Giá trị |
|---|---|
| Screen ID | `ST-24` |
| Module | Student |
| Current source route | `/student/discussions/new` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | Source-backed text submission is implemented. The current catalog/client/server text contract is aligned; the older AC-19 diagram still says `int64`. Stitch-only fields and durable mutation recovery remain open. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [ST-24.md](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24.md), [ST-24_PLAN.md](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_PLAN.md), [ST-24_markers.json](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Soạn title/body, chọn course đã ghi danh, lưu và quay về danh sách.
- In-scope: POST #40 sau hợp đồng title/content hợp lệ → refresh #39; không tự tạo content numeric.
- Out-of-scope: Xem gate bên dưới; không kết luận Study Web route/UI đã wired hoặc runtime đã chạy.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-19 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Soạn title/body, chọn course đã ghi danh, lưu và quay về danh sách. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #40, #39
- Liên kết màn hình dự kiến: [ST-23](../ST-23-DanhSachThaoLuan/00-overview.md), [ST-25](../ST-25-ChiTietThreadVaPhanHoi/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | draft/invalid/submitting/created |
| Current source | Worklog/context Study Web | `/student/discussions/new` and #20/#40/#39 callers are source-wired; course options are ACTIVE-enrollment scoped. Count/list mismatch state preserves returned options and suppresses empty/pagination claims. Runtime is unverified. |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: POST #40 with text content after the current string contract → refresh #39; no numeric content conversion.
- Priority: P2; Gate/source status: **SOURCE_WIRED; RUNTIME NOT VERIFIED**; the older AC-19 `int64` notation needs owner confirmation.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

# ST-24 — Tạo câu hỏi / chủ đề

> **Trạng thái của DD/source snapshot ban đầu:** the excerpt below predates current catalog/source. Current behavior is in “Current source implementation” above: callers #20/#40/#39 are wired and the current API content type is `string`; UI fidelity, other contract questions and deployed runtime remain open.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

### A.1. Định danh và mục tiêu

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | ST-24 — Tạo câu hỏi / chủ đề (Page) |
| Actor | Student theo inventory và AC-19. |
| Mục tiêu expected | Soạn một topic/câu hỏi trong discussion của course mà Student được phép tham gia; tạo thành công rồi quay về danh sách theo inventory. |
| Route inventory | `/student/discussions/new`; expected route from the inventory and current Student route source is wired; runtime remains unverified. |
| Điều kiện trước | AC-19 yêu cầu Student đăng nhập và có quyền tham gia discussion của course. Predicate cụ thể chưa được xác nhận. |
| Điều kiện sau | AC-19: topic/comment được tạo và thread được cập nhật. ST-24 là nhánh tạo root topic, không phải nhánh reply ST-25. |
| API dự kiến | API #40 `POST /api/v1/discussions`; inventory nối API #39 để refresh list sau create. Current #20/#40/#39 route/caller source is present; catalog-vs-source contract gaps remain open. |
| Liên kết màn hình | ST-23 `/student/discussions` → ST-24; sau khi topic xuất hiện trong list, Student có thể đi tiếp ST-25 `/student/discussions/:discussionId`. Không tự chuyển trực tiếp sang ST-25. |
| Elements / events | 26 marker `ST24-EL-01…26`; 11 event `ST24-EV-01…11`. Marker là nhóm visual/control trong ảnh nguồn, không khẳng định runtime component. |
| Trạng thái | DD BLOCKED; IMPLEMENTATION PARTIAL; RUNTIME NOT VERIFIED. |

### A.2. Expected behavior — inventory, AC và API catalog

- Inventory ST-24 yêu cầu soạn title/body, chọn course đã ghi danh, lưu và quay về danh sách; inventory chỉ rõ API #40/#39 và state `draft/invalid/submitting/created`.
- F07 xác định ST-23 #39 → ST-24 #40; nhánh trả lời riêng là ST-25 #42 → #41 → reload #42. Không tạo autosave mutation.
- AC-19 xác định actor Student, precondition đăng nhập + có quyền course discussion, và postcondition topic/comment được tạo, thread cập nhật. Activity diagram có GET #39 trước nhánh quyết định tạo topic hay trả lời; create branch gọi POST #40 rồi thao tác `INSERT Discussion`.
- Current catalog #40 declares `POST /api/v1/discussions`; Student Bearer; body `course_id:int64!`, `title:string!`, `content:string!`; response `ApiEnvelope<Page<Discussion>>`; success HTTP 201 and existing catalog errors. The older AC-19 activity diagram still shows `content:int64`.
- API #40 DD remains `not published because contract decisions remain open`. The text editor sends `content:string` directly; no numeric cast or encoding is used. `Discussion.title` still has no physical source. Enrollment ACTIVE, topic ACTIVE, timestamps, author/comments, transaction and one-item Page remain DERIVED proposals pending approval.

### A.3. Current behavior và tài sản

- [`screen.png`](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/screen.png) nguyên trạng 1600×1591, SHA-256 `45517c46e5274de6a835bc5a746069511f65714803295387cc33459c3d2511ab`. Đây là ảnh mẫu đủ rõ để annotate: shell Student, thông tin semester/trạng thái, trạng thái Mentor online, SLA, course/lesson selectors, title/counter, tags, editor mode và toolbar. Các giá trị hiển thị là static sample, không có data provenance.
- [`code.html`](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/code.html) nguyên trạng, SHA-256 `3311de86bd3e1a6de624cccad1daf709d249d8c9f2ef24d7b79bf9f22693ce35`. Khác PNG: nó chỉ có empty-state “Chưa thể tạo chủ đề thảo luận / Biểu mẫu chưa sẵn sàng” và link về `/student/discussions`; không có form, input, API, auth guard, handler hay data binding.
- Dùng PNG gốc làm nền annotation; không render HTML thay thế vì HTML là một state khác và không chứa form thiết kế. Không sửa `screen.png` hoặc `code.html`.
- Current Study Web source contains the ST-24 route/page and #20/#40/#39 callers; deployed UI runtime has not been verified. These facts supersede the original no-source snapshot.
- Current Study Server source contains Student APIs #39/#40 and their caller contracts; Admin #97/#98 have distinct actors and permissions. #41/#42 remain outside this screen's source-backed flow.
- Checked-in `DB.sql` có candidate `discussions(id BIGSERIAL, course_id NULL, user_id NULL, parent_id NULL, content TEXT NOT NULL, status DEFAULT 'ACTIVE', created_at NOT NULL, updated_at NOT NULL)` nhưng không có `title`; không có default timestamp. DB guide/ERD khác nullability. Đây là DDL artifact, không phải live schema evidence.
- API #40 DD response/source-mapping đề xuất author lookup, comments `[]`, status ACTIVE, one-item Page và server timestamps nhưng đánh dấu DERIVED/SOURCE_REQUIRED; không mô tả các đề xuất này như hành vi đã duyệt.

### A.4. API #40 contract được giữ nguyên và giới hạn

| Thuộc tính | Catalog | Trạng thái hiện tại / giới hạn |
|---|---|---|
| Method / endpoint | `POST /api/v1/discussions` | Current #40 route/view/validator/query/model source and ST-24 caller are present; deployed runtime is unverified. |
| Authentication / role | Bearer JWT; Student | Current route uses Student authentication and derives actor identity from the session; no `user_id` is accepted from the form/body. |
| Path / query | Không có | Không thêm path/query field. |
| Request body | `course_id:int64!`, `title:string!`, `content:string!` | Matches the text editor and current client/server models. No `lesson_id`, `tags`, files or author field is accepted. |
| Success | HTTP 201 `DESIGN_RESOURCE_CREATED`; `ApiEnvelope<Page<Discussion>>` | Current source returns one created discussion with page metadata; the client validates returned ID/course/title/content before refresh. Focused #20/#40/#39 client request-mapping tests cover local wiring; deployed runtime is unverified. |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 422 `DESIGN_VALIDATION_ERROR`; 500 `DESIGN_INTERNAL_ERROR` | Không thêm 404/409/503 hoặc business code mới. Network/timeout là transport failure, không phải catalog code. |
| Side effect | Catalog/AC mong muốn tạo topic | Current #40 source inserts the discussion after validation; physical `title` column, live DB and deployed runtime remain unverified. |

**Contract gaps của API #40:** (1) older AC-19 diagram `content:int64` differs from the current string contract and needs owner confirmation; (2) `title` has no physical column; (3) response `Page<Discussion>` has no page input; (4) course participation predicate; (5) new-topic status/visibility; (6) timestamps and transaction; (7) course/user FK nullability; (8) author and comments projection. The confirmed catalog/client/server content-type bug is resolved.

### A.5. Discrepancies, bảo mật và blocker

| Vấn đề | Evidence | Tác động |
|---|---|---|
| PNG và HTML khác state | PNG có form mẫu; HTML là unavailable fallback. | Giữ cả hai nguyên trạng; không tuyên bố HTML đang thực hiện form. |
| Không có nút submit/save/cancel trong ảnh | Ảnh kết thúc ở vùng editor; inventory yêu cầu tạo/lưu. | Current Angular form adds a create CTA and calls #40/#39; this differs from the design assets and remains a product/DD approval gate. |
| Older AC-19 content notation | Activity diagram says `content:int64`; the current catalog/client/server use text `string` and DDL uses `TEXT`. | Current request mapping is resolved; owner confirmation of the older diagram notation remains open. |
| Thiếu title source và response mapping | DDL không có `title`; author/comments/page/status remain undefined. | Không thể xác định response binding sau create. |
| Course/module option source | Screenshot có course và lesson mẫu; current Angular page loads ACTIVE enrolled courses through #20 for the course selector. API #40 accepts only `course_id`; no lesson selector/source is implemented. | The current course picker is source-wired; lesson options and screenshot sample values remain unsupported. |
| Tags, GFM, attachments, counter và mẫu SLA | Chỉ xuất hiện trên PNG; API #40 không có tags/files, không định nghĩa editor/parser, title max hoặc SLA/mentor data. | Không tự tạo API, validation limit, sanitization/upload flow hoặc business claim. |
| Study Web và Student API runtime | Current Angular route/page calls #20/#40/#39; current Study Server route/module/query sources exist for #39/#40. | Local source/tests do not verify deployed UI/API/auth/database persistence; runtime remains unverified. |

**Bảo mật:** actor dự kiến là Student đã xác thực; user identity, nếu được triển khai, phải đến từ authenticated principal chứ không từ input. Course authorization phải theo policy đã duyệt; hiện chưa có predicate. Không coi static profile/semester/online/SLA literals là principal, enrollment hoặc service status thật. Không show server/network error như `created` hay empty state.

### A.6. Nguồn truy vết

- [Inventory ST-24/F07](../../list_screen.md); [PNG nguồn](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/screen.png), [HTML nguồn](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/code.html), [marker map](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers.json), [overlay](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_markers_overlay.svg), [plan](../../screen_stitch/03_student/ST-24_tao-cau-hoi-chu-de/ST-24_PLAN.md).
- [API catalog #39–#42](../../../../../docs/lists/list_api.md); [API #39](../../../../../apps/study-server/docs/dd/39_discussions/02_Overview.md); API #40 [overview](../../../../../apps/study-server/docs/dd/40_discussions_create/02_Overview.md), [request](../../../../../apps/study-server/docs/dd/40_discussions_create/03_Request.md), [response](../../../../../apps/study-server/docs/dd/40_discussions_create/04_Response.md), [mapping](../../../../../apps/study-server/docs/dd/40_discussions_create/05_Data_Mapping.md), [errors](../../../../../apps/study-server/docs/dd/40_discussions_create/06_Error.md), [API DD overview](../../../../../apps/study-server/docs/dd/40_discussions_create/02_Overview.md).
- [AC/API index](../../../../../apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md), [AC activity diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio), [DB guide](../../../../../apps/study-server/docs/diagrams/DB_UNICA_TABLES.md), [checked-in DDL](../../../../../infra/postgres/study-server/study.sql).
- [Current declared routes](../../../../../../.agents/server-study/apis/declared-routes.md), [Study Web design target](../../../../../../.agents/web-study/design.md), [previous ST-23 DD](../../screen_stitch/03_student/ST-23_danh-sach-thao-luan/ST-23.md).
