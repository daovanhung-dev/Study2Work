# ST-10 — Kiểm tra quyền và bắt đầu học · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `ST-10` |
| Module | Student |
| Current source route | `/student/lessons/1/start` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | **DD BLOCKED** · **Implementation:** PARTIAL / SOURCE_WIRED · **Runtime:** NOT VERIFIED |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.2 / 2026-12-20 |
| Nguồn đối chiếu | [ST-10.md](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10.md), [ST-10_PLAN.md](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10_PLAN.md), [ST-10_markers.json](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Không phát video hay lộ nội dung khi chưa có entitlement được xác minh phía server.
- In-scope: GET #22 → nếu allowed, POST #23 → GET #24 → ST-11; retry/idempotency và #23 auto-vs-click chưa chốt.
- Out-of-scope: Không kết luận các quyết định hợp đồng còn mở hoặc runtime/deployment đã được xác minh.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-14 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Không phát video hay lộ nội dung khi chưa có entitlement được xác minh phía server. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #22, #23, #24
- Liên kết màn hình dự kiến: [ST-11](../ST-11-TrinhHocBaiLessonPlayer/00-overview.md), [ST-09](../ST-09-TongQuanKhoaDangHoc/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | checking/denied/started/failure |
| Current source | ST-10 page/service, StudentApiService, Student route and Study Server handlers | Route is wired; page follows lesson param changes, checks exact #22/#23 success codes and response IDs, and ST-11 owns #24. The preview omits lesson content/media. |
| Runtime | Worklog/context Study Web | `NOT VERIFIED` |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng thiết kế: GET #22 → POST #23 → GET #24 → ST-11. Current client waits for an explicit click for #23 and hands off to ST-11, which owns #24; product trigger and retry/idempotency decisions remain open.
- Priority: P1; Gate/source status: **DD BLOCKED; IMPLEMENTATION PARTIAL / SOURCE_WIRED; RUNTIME NOT VERIFIED:** #22–#24 and ST-10 caller source exist, but access/payload/retry decisions remain; public #09 exposes published `content`/`video_url` without enrollment check; BIGINT vs V1-PILOT UUID progress schema mismatch; ST-09 lessonId handoff absent; ST-11 owns #24; `423_LOCKED`/Session Token copy is static

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-11-20 — Ghi nhận phản hồi API #22/#23 theo business code nguồn và đồng bộ trạng thái khi lessonId đổi; không chạy test/runtime.

## Trạng thái và ranh giới bằng chứng

# ST-10 — Kiểm tra quyền và bắt đầu học

> **DD status:** BLOCKED · **Implementation:** BLOCKED · **Runtime:** NOT VERIFIED

## Current implementation update — 2026-11-20

- `/student/lessons/:lessonId/start` mounts ST-10 behind `StudentLayout`. It follows route param changes, calls #22 on entry, and only enables explicit #23 start after `DESIGN_RESOURCE_RETRIEVED` with the route ID and `PUBLISHED` status. It requires `DESIGN_RESOURCE_CREATED` and a matching PUBLISHED lesson before navigating to ST-11, which calls #24. Lesson content and media stay out of the ST-10 preview.
- Current #22 checks course publication and enrollment but does not filter lesson status; #23 does not independently check publication. The client gates the start action on #22's response, while the server discrepancy remains. A safe ST-09 lessonId handoff and deployed behavior remain unverified.
> **Phạm vi phiên:** chỉ ST-10. Đây là đặc tả theo bằng chứng thiết kế/source hiện có; mockup và API unpublished không xác nhận hành vi đang chạy.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | ST-10 — Kiểm tra quyền và bắt đầu học (Transition) |
| Mục tiêu mong đợi | Kiểm tra Student có quyền học lesson, ghi nhận lần bắt đầu theo contract đã duyệt, lấy nội dung lesson rồi chuyển sang ST-11. Nếu access bị từ chối, không tải nội dung/media. |
| Actor | Student đã đăng nhập và đã enrolled vào course chứa lesson theo AC-14. AC-15 yêu cầu Student có quyền xem lesson. |
| Route | Inventory đề xuất /student/lessons/:lessonId/start. Study Web không có editable source/router; route chưa được xác minh khi chạy. |
| Input chính | lessonId từ ST-09. Path param được catalog #22–#24 khai báo lesson_id:int64!; range/validation ngoài kiểu bắt buộc chưa được chốt. |
| Màn hình trước/sau | ST-09 → ST-10 → ST-11. ST-09 design hiện không có lesson list/selection hoặc lessonId handoff; ST-11 route được inventory ghi là /student/lessons/:lessonId. |
| API thiết kế | #22 GET /api/v1/lessons/{lesson_id}/access; #23 POST /api/v1/lessons/{lesson_id}/start; #24 GET /api/v1/lessons/{lesson_id}. Cả ba yêu cầu Bearer JWT/Student trong catalog, nhưng chưa có current route/module/query/test source. |
| Asset hiện có | PNG đầy đủ 1566×1600; HTML mockup tĩnh cho entitlement gate. Hình là thiết kế handoff, không phải browser/runtime capture. |
| Trạng thái | DD BLOCKED bởi access predicate, payload, idempotency, lesson projection và upstream lessonId chưa chốt. Implementation PARTIAL / SOURCE_WIRED; runtime NOT VERIFIED. |

### Nguồn và mức độ bằng chứng

| Nguồn | Điều dùng làm bằng chứng | Trạng thái |
|---|---|---|
| [Screen inventory](../../list_screen.md) và [global plan](../../screen_stitch/dd_screens/PLAN.md) | ST-10 route, actor, AC-14, APIs #22–#24, trạng thái checking/denied/started/failure và thứ tự gọi dự kiến. | Expected design |
| [ST-10 plan](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10_PLAN.md) | Scope, source audit, marker/event coverage, blockers. | Plan complete |
| [AC API index](../../../../../apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md) và [AC-14/15 diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio) | AC-14 precondition enrollment, access/prerequisite decision, start/progress flow, content access. | Business design; chi tiết predicate/response còn mở |
| [API catalog](../../../../../docs/lists/list_api.md) | Method/path/auth/path param/response/status codes cho #22–#24. | Declared design |
| [API #22 DD](../../../../../apps/study-server/docs/dd/22_lessons_access/00_Cover.md), [API DD overview](../../../../../apps/study-server/docs/dd/22_lessons_access/02_Overview.md) | Access rule, identity, 403 reason, 404, projection. | not published because contract decisions remain open |
| [API #23 DD](../../../../../apps/study-server/docs/dd/23_lessons_start/00_Cover.md), [API DD overview](../../../../../apps/study-server/docs/dd/23_lessons_start/02_Overview.md) | UPSERT identity/state, repeated start, response, authorization, transaction. | not published because contract decisions remain open |
| [API #24 DD](../../../../../apps/study-server/docs/dd/24_lessons_detail/00_Cover.md), [API DD overview](../../../../../apps/study-server/docs/dd/24_lessons_detail/02_Overview.md) | Entitlement/publish predicate, projection, error/null rules. | not published because contract decisions remain open |
| Study Server router/modules/tests | #22–#24 Student routes, handlers, queries/models and focused tests; Admin lesson APIs #82–#86 use a separate `/admin` path and permission. | Source-backed current endpoints; implementation still has the predicate/response gaps listed below |
| [API #09 current route/query/view](../../../../../apps/study-server/app/api/v1.py), [query](../../../../../apps/study-server/app/modules/guest/api_09_courses_curriculum/query.py), [view](../../../../../apps/study-server/app/modules/guest/api_09_courses_curriculum/view.py) | Public curriculum query returns published lesson fields including `content` and `video_url`; no auth/enrollment context is passed. | Source-backed current behavior; this is not the #24 access contract |
| [DB design](../../../../../apps/study-server/docs/diagrams/DB_UNICA_TABLES.md), [BIGINT DDL](../../../../../infra/postgres/study-server/study.sql), [V1-PILOT UUID DDL](../../../../../infra/postgres/02_study_db.sql), [database context](../../../../../../.agents/project/database.md) | Two checked-in models differ for `lesson_progress`; no API #23 mapping or live metadata is verified. | Design/bootstrap artifacts; live schema NOT VERIFIED |
| [ST-10 page/service](../../../src/app/features/student/ST10/pages/st10-page.ts), [Student API adapter](../../../src/app/core/http/student-api.service.ts), [Student routes](../../../src/app/features/student/student.route.ts) | Current caller, route, token acquisition boundary and intended visual target. | Source-wired; session/live runtime is not verified |
| [Source PNG](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/screen.png), [source HTML](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/code.html), [marker map](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/ST-10_markers.json), [annotated PNG](../../screen_stitch/03_student/ST-10_kiem-tra-quyen-va-bat-dau-hoc/screen_annotated.png) | Static appearance and interactive markup. | Design assets, not runtime evidence |

### Discrepancies cần giữ rõ

1. Asset hiển thị STATUS: 423_LOCKED. API catalog #22–#24 không khai báo HTTP 423 hoặc business code tương ứng; đây là static copy, không phải API response.
2. API #22 kiểm tra access nhưng success schema là ApiEnvelope<Lesson>, không có access boolean; AC-14 nói nhánh deny trả 403 “+ lý do”, nhưng catalog/envelope chưa quy định field reason. HTTP 200/403 cho phép phân nhánh theo status ở mức thiết kế, song predicate và reason chưa chốt.
3. AC-14 mô tả #23 UPSERT lesson_progress sang IN_PROGRESS; catalog #23 trả 201 Created và ApiEnvelope<Lesson>. Key, repeated-start semantics, field preservation, idempotency, response assembly và direct-call authorization còn mở.
4. #23 generic Lesson response có thể gồm content/video_url theo reusable schema; chưa có quyết định xác nhận payload nào được trả ở bước start.
5. #24 trả ApiEnvelope<Lesson>, với content/video_url optional trong catalog; API chưa có current implementation để xác nhận authorization, publication checks hoặc null serialization.
6. ST-09 source hiện không có lesson card/selection và CTA không có lessonId; vì vậy flow tới ST-10 thiếu đầu vào trong bộ screen design hiện có.
7. HTML nói “Session Token”, “giải phóng media” và “khóa vĩnh viễn” nhưng API catalog/DD không khai báo token/media grant hoặc trạng thái khóa vĩnh viễn.
