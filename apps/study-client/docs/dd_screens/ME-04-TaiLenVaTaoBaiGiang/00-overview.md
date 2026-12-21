# ME-04 — Tải lên và tạo bài giảng · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `ME-04` |
| Module | Mentor |
| Current source route | `/mentor/courses/1/lectures/new` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | `DD BLOCKED` for unsupported design fields/lifecycle; current source implements a partial screen. Browser/runtime status: `RUNTIME NOT VERIFIED`. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [ME-04.md](../../screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04.md), [ME-04_PLAN.md](../../screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_PLAN.md), [ME-04_markers.json](../../screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/ME-04_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/04_mentor/ME-04_tai-len-va-tao-bai-giang/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Form lecture metadata, sắp xếp thứ tự, đính kèm media.
- In-scope: GET #46 course list → POST #34 upload → POST #47 create Markdown lecture in `PENDING_REVIEW` with its course-tree pointer → open ME-05/#48; Admin reviews it through AD-10/#78 and AD-11/#79–#81.
- Out-of-scope: Module hierarchy, draft/autosave, duration, media type metadata and other fields without source contracts.

## Current implementation (2026-12-16)
- The route and page are present. ME-04 calls #46 with `page=1,size=100`, uploads selected files through #34 as `purpose=LECTURE`, submits the returned IDs and Markdown `content:string` to #47, then opens ME-05 using the returned lecture ID. #46 performs separate COUNT and LIST queries; the client validates each page field and derived `total_pages` without requiring the separately read count to be at least the returned item count. The content textarea has accessible Markdown insertion actions for emphasis, headings, lists, quotes and code; they modify the same string submitted to #47. The supported form uses a two-column desktop layout and stacks at tablet/mobile widths.
- API #34/#47 enforce direct course ownership. #47 stores the Lesson, ordered upload links and root `LESSON` Content pointer atomically in `PENDING_REVIEW`; API #78 includes that pointer in the Admin queue. Only API #80 approval publishes the linked Lesson. Assigned-course access, upload cleanup, modules, autosave and other mockup fields remain unsupported.
- Latest local verification (2026-11-27): five routed ME-04 tests pass, and the full Study Web suite passes 105 spec files / 380 tests. The latest production build passes with a 474.39 kB initial bundle and 18 component-style warnings; the production source was unchanged by this test-only slice. Browser acceptance, live API/database and storage remain unverified.
- Route deactivation is blocked during #34/#47 writes so a pending mutation cannot silently lose its result when leaving ME-04.
- A second #47 submit event is ignored while a create request is already in flight; the button state remains the primary UI guard and no idempotency behavior is inferred.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-21 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Form lecture metadata, sắp xếp thứ tự, đính kèm media. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #46, #34, #47
- Liên kết màn hình dự kiến: [ME-05](../ME-05-XemBaiGiangMentor/00-overview.md), [ME-03](../ME-03-WorkspaceKhoaHocCuaMentor/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | draft/uploading/creating/422/error |
| Current runtime | Study Web route/page/source | `WIRED IN SOURCE` / browser and live runtime not verified |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: #46 → #34 → #47 (`content:string`, Markdown; automatically `PENDING_REVIEW`) → ME-05/#48; Admin approves through AD-10/#78 and AD-11/#79–#81. UI design remains partial because mockup editor and other lifecycle fields are not all supported by current APIs.
- Priority: P1; Gate/source status: **D**; content and asset ID mapping are resolved by T041; lifecycle, assigned-course access and unsupported fields remain open.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

# ME-04 — Tải lên và tạo bài giảng

> **DD status:** `DD BLOCKED` for fields/lifecycle beyond the current contract.
> **Implementation status:** `PARTIAL SOURCE IMPLEMENTATION` — route/page and #46/#34/#47 callers are wired.
> **Runtime status:** `RUNTIME NOT VERIFIED` — no test/build/browser/live API run in the active task.
> **Scope phiên:** chỉ Screen ID ME-04.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: 1. Tổng quan

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID | ME-04 |
| Tên | Tải lên và tạo bài giảng |
| Mục tiêu | Tạo lecture trong course, tải media/tài liệu qua API #34 rồi gửi metadata và asset references qua API #47. |
| Actor dự kiến | Mentor đã đăng nhập. AC-21 cho phép sở hữu hoặc được phân công course; current APIs chỉ chấp nhận trực tiếp owner. |
| Route đề xuất | `/mentor/courses/:courseId/lectures/new`; route chưa được wire. `courseId` phải tương thích signed int64 của #34/#47. |
| Trước màn hình | ME-03 workspace/course context hoặc deep link; authenticated MENTOR session; quyền truy cập course cần được xác minh. |
| Sau thành công | ME-05 `/mentor/lectures/:lectureId`; ME-05 dùng GET #48 để đọc lại lecture và asset links. Quay lại ME-03 dùng course context hiện tại. |
| API | GET #46 context; POST #34 upload; POST #47 create; GET #48 downstream read. |
| Thiết kế được cung cấp | `screen.png` và `code.html`; đây là sample/mockup, không phải runtime. |

### 1.1 Trạng thái bằng chứng

| Nhóm | Kết luận | Bằng chứng |
|---|---|---|
| Expected behavior | Form metadata, thứ tự, media, tạo lecture; inventory nêu #46 → #34 → #47 và trạng thái draft/uploading/creating/422/error. | [`list_screen.md` ME-04](../../list_screen.md#L164), AC-21. |
| Current UI | Historical preimplementation snapshot: source mockup HTML had no form/API and its CTA faked success after 900 ms. Current Study Web page contains a form, source-backed API callers and basic Markdown insertion actions; WYSIWYG/preview remain unavailable. | Original checkout/mockup; current source is under `src/app/features/mentor/ME04/`. |
| Current backend source | #34, #46, #47, #48 có route/module source; #34/#47 side effects và response được ghi ở dưới. | [`app/api/v1.py`](../../../../../apps/study-server/app/api/v1.py#L697), module source liên kết ở §10. |
| API tests | Test source có cho các nhánh chính; đã đọc nhưng **không chạy trong phiên này**. Test DB/provider giả không xác minh live deployment. | Test files ở §10; `.agents/server-study/tests.md`. |
| Persistence/runtime | SQL legacy BIGINT và migrations 004/005 có trong repo; live DB, migration deployment, object storage credentials/network chưa xác minh. | `infra/postgres/study-server/study.sql`, migrations 004/005. |
