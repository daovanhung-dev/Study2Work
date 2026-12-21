# ME-16 — Tiến độ toàn khóa học · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `ME-16` |
| Module | Mentor |
| Current source route | `/mentor/courses/1/progress` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | source status: Source status is described in the source DD. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.1 / 2026-12-20 |
| Nguồn đối chiếu | [ME-16.md](../../screen_stitch/04_mentor/ME-16_tien-do-toan-khoa-hoc/ME-16.md), [ME-16_PLAN.md](../../screen_stitch/04_mentor/ME-16_tien-do-toan-khoa-hoc/ME-16_PLAN.md), [ME-16_markers.json](../../screen_stitch/04_mentor/ME-16_tien-do-toan-khoa-hoc/ME-16_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/04_mentor/ME-16_tien-do-toan-khoa-hoc/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Bảng roster progress; filter/support categories chưa có contract.
- In-scope: #65 local source trả derived student progress page nhưng catalog còn Page<Course>; numeric course_id cần mapping; chỉ handoff student_id sang ME-17/#67 khi có row; #66 thuộc ME-18, AC-26 ordering khác inventory.
- Out-of-scope: Xem gate bên dưới; không kết luận Study Web route/UI đã wired hoặc runtime đã chạy.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-26 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Bảng roster progress; filter/support categories chưa có contract. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #65
- Liên kết màn hình dự kiến: [ME-17](../ME-17-TienDoTungHocVien/00-overview.md), [ME-18](../ME-18-AnalyticsKhoaHoc/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | loading/empty/ready/denied |
| Current source/runtime | Current Study Client source | `SOURCE-WIRED / PARTIAL` · `BROWSER RUNTIME NOT VERIFIED` |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: #65 local source trả derived student progress page nhưng catalog còn Page<Course>; numeric course_id cần mapping; chỉ handoff student_id sang ME-17/#67 khi có row; #66 thuộc ME-18, AC-26 ordering khác inventory.
- Priority: P2; Gate/source status: **R**; #65 route/module/query/model/focused tests and current Study Client caller exist. **SOURCE-WIRED / PARTIAL:** route-reactive read, strict Page/row validation, retry and ME-17 links. **OPEN:** API DD remains unpublished/DERIVED, response/catalog mismatch, slug→int64 context, roster bound, filter/search/reminder data, AC-26 ordering, live schema/runtime.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

# ME-16 — Tiến độ toàn khóa học

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | ME-16 — Tiến độ toàn khóa học |
| Mục tiêu danh mục | Cho Mentor xem tiến độ học viên trong một course và mở chi tiết học viên; danh mục cũng liên kết ME-18 analytics. |
| Actor | Mentor. Local API #65 yêu cầu Bearer token có role `MENTOR`; đây chưa phải bằng chứng Study Web có auth guard. |
| Route dự kiến | `/mentor/courses/:courseId/progress` theo `list_screen.md`; app/router Study Web hiện `UNWIRED`. `courseId` cần mapping sang int64 để gọi API. |
| Điều kiện vào | Danh mục kỳ vọng Mentor đã xác thực và có course context. Local #65 kiểm tra course tồn tại và direct owner `courses.mentor_id`. Quy tắc assigned-course chưa được xác nhận. |
| Điều kiện ra | Candidate sang ME-17 với `course_id:int64` và `student_id:int64` qua API #67; candidate sang ME-18 với course ID qua #66. Cả hai link và handoff chưa wired trong prototype. |
| API liên quan | #65 roster progress; #67 student detail ở ME-17; #66 analytics thuộc ME-18. API #46 có course list numeric ID nhưng không có slug mapping cho selector prototype. |
| Trạng thái tài liệu | **DD READY** — source-backed behavior, prototype và blocker được tách biệt. |
| Trạng thái triển khai | **IMPLEMENTATION BLOCKED** — các contract, định danh course, dữ liệu filter và luồng AC-26 chưa được xác nhận; Study Web `UNWIRED`. |
| Trạng thái chạy thật | **RUNTIME NOT VERIFIED** — không có Study Web runtime/deployment/live schema verification trong phiên này. |

### Nguồn và độ tin cậy

| Nguồn | Nội dung dùng trong đặc tả | Mức bằng chứng |
|---|---|---|
| [Danh mục màn hình](../../list_screen.md) | Tên, route dự kiến, AC-26, #65, link ME-17/ME-18 và states kỳ vọng | Expected behavior |
| [Kế hoạch DD màn hình](../../screen_stitch/dd_screens/PLAN.md) | Blocker catalog `Page<Course>` của #65 | Expected behavior / tracker |
| [AC-26 diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_03_MENTOR_TEACHING.drawio) | API sequence, roles, inputs, response catalog và error set | Expected behavior; có discrepancy với screen inventory |
| [API catalog](../../../../../docs/lists/list_api.md) | #65–#67 method/path/request/response được khai báo | Expected behavior; catalog chưa khớp local response |
| [API #65 route](../../../../../apps/study-server/app/api/v1.py) và [module](../../../../../apps/study-server/app/modules/mentor/api_65_mentor_course_progress/view.py) | Local route, auth, owner check, SQL result, response/error behavior | Current source, chưa xác nhận deployment/live schema |
| [API #65 model](../../../../../apps/study-server/app/modules/mentor/api_65_mentor_course_progress/models.py) và [query](../../../../../apps/study-server/app/modules/mentor/api_65_mentor_course_progress/query.py) | Local response fields, roster eligibility, lesson/progress selection and formula | Current source; local assumptions là DERIVED trong API DD |
| [API #65 DD](../../../../../apps/study-server/docs/dd/65_mentor_course_progress/02_Overview.md) | publication status, contract questions, derived behavior | Current documentation; needs confirmation |
| [API #65 focused tests](../../../../../apps/study-server/tests/modules/mentor/api_65_mentor_course_progress/test_mentor_course_progress.py) | Test cases được khai báo cho local implementation | Test source inspected; tests không chạy trong phiên này |
| `code.html`, `screen.png` | Static visual and controls | Prototype only, not runtime |

### Discrepancies và blockers

1. **API response:** AC-26/catalog khai báo `ApiEnvelope<Page<Course>>`; local #65 trả `ApiEnvelope<MentorStudentProgressPage>`. Không coi response local là contract đã duyệt và không map course fields sang roster progress.
2. **AC-26 ordering:** diagram đi `#65 → aggregate enrollment/progress → #66 → aggregate learning events → chọn Student → #67`; `list_screen.md` tách ME-16/#65 → ME-17/#67 và ME-18/#66. Chờ flow owner xác nhận vị trí analytics.
3. **Course identity:** route/#65 nhận signed int64; prototype selector có slug `cs-frontend-2025`, `fs-backend-nodejs`, `ai-ml-pipeline`. Không có mapping; hiện chưa thể gọi #65 an toàn từ selector.
4. **Data availability:** local #65 không trả email, last activity, submissions, attendance, due date, course name/code, enrollment timestamp, reminder/risk category, update time hoặc sync state.
5. **Filtering/search:** #65 không nhận filter/search; category thresholds và server/client query contract chưa có.
6. **Roster bound:** local #65 trả toàn bộ roster trong một trang, không request pagination; giới hạn an toàn và hành vi roster lớn chưa được chốt.
7. **Source/schema:** API #65 DD còn unpublished; contract decisions remain open; local SQL dùng legacy BIGINT schema, khác V1-PILOT UUID/versioned schema; live DB/deployment chưa verified.
8. **Web app:** prototype anchors/controls chưa wired; Study Web không có route, client hay runtime để xác minh.
9. **Visual claims:** class code, số `0`, “Vừa xong”, “đồng bộ trực tiếp”, “Mỗi 15 phút”, cohort diagnosis, SCORM/xAPI, WCAG, nộp bài và chuyên cần đều là static copy/data; không coi là runtime facts.

### Current Study Client source (2026-11-21)

- The Mentor router registers `/mentor/courses/:courseId/progress`; ME16 reacts to route parameter changes, cancels the previous #65 request, and exposes invalid-ID, loading, empty, error/retry and ready states.
- It validates `DESIGN_RESOURCE_RETRIEVED`, exact source Page metadata (`page=1`, `size=total=items.length`, `total_pages=1` when nonempty and 0 when empty), unique safe Student IDs, progress counts and percentages before rendering.
- #65's local backend checks direct course ownership and returns all ACTIVE-enrollment Students in one unpaginated snapshot over PUBLISHED lessons. The catalog's `Page<Course>` and this local `Page<MentorStudentProgress>` remain discrepant; no timeline/filter/risk fields are inferred.
- Optional #65 Student avatars render only from HTTPS or same-origin HTTP with `no-referrer` and name-initial fallback on missing/unsafe/load-failed images. Validated Student IDs link to ME17. Runtime/live schema and tests remain unverified/not run.
