# AD-16 — Tạo/chỉnh sửa quiz · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `AD-16` |
| Module | Admin |
| Current source route | `/admin/quizzes/new` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | `DD BLOCKED` · create/edit source paths are implemented with DERIVED local contracts; catalog approval, database integration and browser runtime remain unverified |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [AD-16.md](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16.md), [AD-16_PLAN.md](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_PLAN.md), [AD-16_markers.json](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Builder create/update với dirty/unpublished-loss guard cần được chốt; AD-15 là entry, AD-17 là statistics handoff theo AC-35.
- In-scope: POST #88 khi tạo; GET #112 và PUT #89 khi sửa theo user-authorized DERIVED local implementation. #112 is not in the direct API catalog, and #89 still has no catalog body; create/update nested schemas and full-replacement behavior remain DERIVED. Autosave copy in the prototype has no persistence source.
- Out-of-scope: Không kết luận AC-35 create/update đã hoàn tất hoặc runtime đã chạy. Angular route và safe draft page hiện đã có trong source.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-35 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Builder create/update với dirty/unpublished-loss guard cần được chốt; AD-15 là entry, AD-17 là statistics handoff theo AC-35. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #73, #88, #89
- Liên kết màn hình dự kiến: [AD-15](../AD-15-DanhSachBaiKiemTra/00-overview.md), [AD-17](../AD-17-ThongKeBaiKiemTra/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | blank/draft/loading/ready/dirty/invalid/saving/created/updated/not-found/conflict/unauthorized/forbidden/error |
| Current source/runtime | Angular routes, page, API services and focused specs | Create loads Course options from #73 and submits #88. Edit validates positive signed-int64 plus JavaScript-safe IDs, loads ordered quiz/question/choice data from local #112, and submits the #88-shaped full replacement via #89. The client validates the returned Quiz, locks uncertain writes until #112 reconciliation, and blocks edits until detail loads. Nested request/detail schema and replacement semantics are `DERIVED`; PostgreSQL/browser runtime is `NOT VERIFIED`. |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: create đọc lựa chọn khóa học từ #73 và POST #88; edit GET #112 rồi PUT #89 với current full-replacement body. A changed or uncertain update must be reconciled by reloading #112 before another write. API #112 is locally registered but absent from the direct catalog; #89 body remains absent from the catalog. Autosave and post-save navigation policy are still open.
- Priority: P1; local #73/#88/#89/#112 source and focused screen specs exist. API DD remains unpublished. **DD BLOCKED; source implementation present:** local edit uses ordered detail plus whole-question-set replacement and refuses retries after an unknown write until reread; these are `DERIVED`. AC-35 fine-grained permission vs shared `ADMIN`, legacy/V1-PILOT/live schema, PostgreSQL transaction behavior, autosave/navigation and browser runtime remain unverified.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-11-16 — Đối chiếu Angular source: route AD-16 đã đăng ký; page chỉ giữ draft local, khóa edit/add/save và chưa gọi API. Runtime vẫn chưa xác minh.
- 2026-11-21 — Create mode tải options qua #73 và gọi #88 với outer body đúng catalog; nested request theo current validator và vẫn `DERIVED`. Edit/#89 tiếp tục khóa. Không kiểm tra runtime.
- 2026-11-21 — Create mode đối chiếu `pagination.page` từ #73 với trang đã gửi; backend source echo trang yêu cầu, kể cả khi trang vượt `total_pages`. Không kiểm tra runtime.
- 2026-12-14 — Edit mode now loads #112 and submits the current #89 full-replacement request; focused AD-16 tests pass 10/10. This verifies client HTTP behavior against fixtures only. Catalog contract approval, PostgreSQL, authenticated browser and production deployment remain unverified.

## Trạng thái và ranh giới bằng chứng

# AD-16 — Tạo/chỉnh sửa bài kiểm tra

> **Trạng thái:** `DD BLOCKED` · `IMPLEMENTATION BLOCKED` · `RUNTIME NOT VERIFIED`<br>
> **Phạm vi:** Màn hình quản trị bài kiểm tra, AC-35, chỉ Screen ID AD-16.<br>
> **Quy ước chứng cứ:** `EXPECTED` là yêu cầu/contract; `CURRENT` là ảnh, HTML hoặc source hiện tại; `DERIVED` là hành vi chỉ có trong triển khai local nhưng chưa được owner duyệt; `BLOCKER` là điều kiện chưa đủ để triển khai an toàn.

Ảnh nguồn [screen.png](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/screen.png) được giữ nguyên. Ảnh đánh số [screen_annotated.png](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/screen_annotated.png) có 35 marker; [AD-16_markers.json](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_markers.json) là bản đồ ID/tọa độ, [AD-16_markers.svg](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_markers.svg) là overlay có thể kiểm tra. Kế hoạch được lập trước các artifact này tại [AD-16_PLAN.md](../../screen_stitch/05_admin/AD-16_tao-chinh-sua-quiz/AD-16_PLAN.md).

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

### A.1. Mục tiêu, actor và trạng thái

| Thuộc tính | Đặc tả và bằng chứng |
|---|---|
| Screen ID / tên | `AD-16` — Tạo/chỉnh sửa quiz (Page); tiêu đề prototype “Thiết lập và biên tập bài kiểm tra trắc nghiệm”. |
| Mục tiêu | Cung cấp luồng cấu hình Quiz và Question/Choice để thực hiện nhánh CREATE API #88 hoặc UPDATE API #89 theo AC-35. |
| Actor | `EXPECTED`: Admin có `quiz management permission` theo AC-35. `CURRENT`: local endpoint dùng shared role guard `ADMIN`; mapping permission chi tiết chưa được xác nhận. |
| Điều kiện vào | Create đi từ AD-15 qua nhánh #88. Edit đi từ AD-15 qua #89 với Quiz ID. Angular route đã đăng ký và `AD16Page` đọc `quizId`; edit input vẫn khóa vì thiếu GET detail. API catalog yêu cầu Bearer JWT, role Admin. |
| Điều kiện sau | AC-35 nêu Quiz được tạo/cập nhật. Nơi chuyển đến sau thành công, cách refetch AD-15, giữ filter/page, và điều kiện đi tiếp AD-17 chưa được định nghĩa. |
| Route | `/admin/quizzes/new` và `/admin/quizzes/:quizId/edit` đã đăng ký trong Angular source; runtime chưa xác minh. |
| Quan hệ màn hình | AD-15 là entry point/list; AD-17 là statistics screen tiếp theo theo AC-35. Nút Hủy quay về hash `#/admin/quizzes` trong HTML nhưng runtime navigation chưa được xác minh. |
| Triển khai UI | `PARTIAL`: Angular route và safe draft page tồn tại; chưa gọi API. Screenshot/HTML Stitch vẫn là prototype tĩnh. |

### A.2. Contract API và current source

| API | Contract trực tiếp trong catalog | Current local source (không thay thế contract) |
|---|---|---|
| #88 Create | `POST /api/v1/admin/quizzes`; Bearer JWT/Admin; body `{config:string!, questions:string!}`; response `ApiEnvelope<Quiz>`; 201 `DESIGN_RESOURCE_CREATED`; 401/403/422/500. API DD `not published because contract decisions remain open`. | Route #88 parse raw body sau shared `ADMIN` guard. Strict outer body gồm đúng hai chuỗi `config`, `questions`; validator decode hai chuỗi JSON và áp dụng nested shape `config{course_id:int,title:string,duration_minutes?:int|null,passing_score:string}`, `questions[{text,type,choices[{text,is_correct?}]}]`. Shape này là `DERIVED`. Local code chỉ xác nhận Course tồn tại, ghi Quiz + Question + Choice theo thứ tự request (candidate order zero-based), map response rồi mới commit; lỗi sau khi bắt đầu transaction rollback. Response local có `is_correct`. |
| #89 Update | `PUT /api/v1/admin/quizzes/{quiz_id}`; Bearer JWT/Admin; path `quiz_id:int64!`; catalog **không khai báo body**; response `ApiEnvelope<Quiz>`; 200 `DESIGN_RESOURCE_UPDATED`; 401/403/404/422/500. API DD `not published because contract decisions remain open`. | Route local nhận raw body và path; shared `ADMIN` guard chạy trước parse. Local handler yêu cầu positive int64 và reuse validator/body như #88. Khóa Quiz/children; nếu có attempt hoặc answer history trả 422 trước write; xác nhận Course tồn tại (local fallback cho phép chuyển Quiz sang Course khác), không thấy policy course-status/enrollment; cập nhật metadata rồi xóa Choices trước Questions và thêm replacement set theo request order (candidate order zero-based); response mapping hoàn tất trước commit. Local source không có optimistic version. Body, full replacement, history refusal, course move, locks và tombstone handling là `DERIVED`. |

Không có `GET /api/v1/admin/quizzes/{quiz_id}` để tải dữ liệu edit. #87 là list metadata-only trong local source (`questions=[]`), còn catalog response cardinality cũng khác local Page projection. Vì vậy AD-16 không có nguồn xác nhận để prefill Quiz và Question Builder khi mở edit route. Không gọi #87 thay thế detail.

### A.3. Quy tắc dữ liệu, bảo mật và blocker

- Direct catalog chỉ công bố top-level body strings cho #88; cấu trúc JSON bên trong hai chuỗi chưa được catalog/API DD duyệt. Local nested fields, QuestionType `SINGLE_CHOICE|MULTIPLE_CHOICE|TRUE_FALSE`, `is_correct` mặc định false, thứ tự câu hỏi/lựa chọn và giới hạn storage là `DERIVED`.
- Local validator không yêu cầu title có ký tự tối thiểu hoặc Question/Choice array có số lượng tối thiểu; không suy ra câu hỏi rỗng được chấp nhận theo business policy chỉ vì local model cho phép. Cần owner chốt ràng buộc Quiz/Question/Choice.
- UI hiện đánh dấu tên và khóa học là bắt buộc, nhưng HTML không đặt thuộc tính `required`; local validator không yêu cầu title có ký tự tối thiểu. Local #88 yêu cầu `course_id` signed int64, title tối đa 200 ký tự, `duration_minutes` int32 nullable, `passing_score` decimal string lưu được trong NUMERIC(5,2) (local helper cho phép đến ±999.99). Đây là kiểm tra storage của source, không xác nhận business range.
- Prototype đặt `min=1,max=300` cho duration và `min=0,max=100` cho điểm. Các khoảng này không có trong contract catalog hoặc AC-35. UI score dùng number input nhưng local request nhận string; chuyển đổi/chính xác thập phân chưa có mapping được duyệt. UI hiện không có course option hoặc ID source.
- Local migration `013_quiz_question_type_and_choice_order.sql` bổ sung `question_type` nullable và `quiz_choices.sort_order`; đây là candidate trên legacy BIGINT schema, không chứng minh migration đã deploy. V1-PILOT dùng UUID `assessments/questions/options`, không được trộn với ID/schema hiện tại của API #88/#89.
- Admin response local có answer key `is_correct`; bất kỳ mapping nào sang Student API #28 phải loại bỏ field này. AC-35 permission chi tiết và local shared `ADMIN` guard chưa được reconcile.
- Các thông báo autosave, Safe Mode, RBAC, “SYSTEM NORMAL”, schema sync và Questions Builder Gate chỉ là copy prototype. Không có localStorage, API call, form submit hay auth check phía client.
- `.agents/web-study/design.md` là target ocean-blue, Inter/system, centered/responsive; prototype hiện dùng full-width cobalt/Plus Jakarta. Target design là quy chuẩn hướng tới, không phải bằng chứng runtime.
