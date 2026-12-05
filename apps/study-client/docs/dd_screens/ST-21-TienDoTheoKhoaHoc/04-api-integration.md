# ST-21 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## Current caller status — 2026-12-05

ST-21 calls #37 and displays an overall completed/total fraction plus lesson,
quiz and assignment counts. Current server source checks Student role and
ACTIVE enrollment, counts PUBLISHED lessons/quizzes and all assignment rows
(no assignment publication column exists in checked-in DDL), and returns a
decimal-string `course_id`. Completion/weighting rules are task-local DERIVED
and await owner confirmation. The response has no lesson timeline or
timestamps. The design-time excerpts below predate current source.

The client shares the #37 projection guard with ST-09: it validates string
course identity, category counts, completed ≤ total, safe aggregate sums, the
exact floor percentage formula and `has_content`. Route changes cancel stale
requests. The detailed legacy contract excerpt below is historical; current
catalog/server/client use `ApiEnvelope<CourseProgress>`.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `ST-21-API-001` | #37 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #37
- Orchestration/data notes: GET #37 theo course_id; liên kết lesson_id → ST-10/11 sau gate.
- BE/source status và gate: #37 `SOURCE_WIRED`; per-lesson state/timestamps and a populated Stitch target remain unavailable.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: Nguồn truy vết

- [Inventory / ST-21 / F07](../../list_screen.md)
- [Original PNG](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/screen.png), [HTML companion](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/code.html), [render tĩnh](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/screen_rendered.png), [annotated image](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/screen_annotated.png), [marker map](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21_markers.json), [plan](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21_PLAN.md)
- [API catalog](../../../../../docs/lists/list_api.md)
- [API #37 overview](../../../../study-server/docs/dd/37_users_me_progress_course/02_Overview.md), [request](../../../../study-server/docs/dd/37_users_me_progress_course/03_Request.md), [response](../../../../study-server/docs/dd/37_users_me_progress_course/04_Response.md), [data mapping](../../../../study-server/docs/dd/37_users_me_progress_course/05_Data_Mapping.md), [errors](../../../../study-server/docs/dd/37_users_me_progress_course/06_Error.md), [open questions](../../../../study-server/docs/dd/37_users_me_progress_course/OPEN_QUESTIONS.md)
- [AC/API index](../../../../study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md), [AC-18 diagram](../../../../study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio)
- [DB table guide](../../../../study-server/docs/diagrams/DB_UNICA_TABLES.md), [legacy Study DDL](../../../../../infra/postgres/study-server/DB.sql), [V1-PILOT DDL](../../../../../infra/postgres/02_study_db.sql)
- [Current Study route inventory](../../../../../.agents/server-study/apis/declared-routes.md), [Study Web design target](../../../../../.agents/web-study/design.md)

### Trích từ DD nguồn: A.4. API và trạng thái source

| Thuộc tính | API #37 |
|---|---|
| Method / endpoint | `GET /api/v1/users/me/progress/{course_id}` |
| Authentication | Bearer JWT; role Student theo catalog. Current `validate_course_progress_request` validates the token and Student role; the query uses the token-derived user ID and requires an ACTIVE enrollment. This is local source evidence only. |
| Path | `course_id:int64!`; current source parses a positive int64 and returns `DESIGN_RESOURCE_NOT_FOUND` for an invalid or unavailable course. |
| Query / body | Không có query parameter hoặc request body trong catalog/DD request. |
| Success | Catalog declares `ApiEnvelope<UserProfile>`, which conflicts with the current local `ApiEnvelope<CourseProgress>` response (`course_id`, lesson counts, percentage, `has_content`). No contract approval or deployed response is inferred. |
| Errors | Catalog expects 401 `DESIGN_AUTHENTICATION_REQUIRED`, 403 `DESIGN_ACCESS_DENIED`, 404 `DESIGN_RESOURCE_NOT_FOUND`, 500 `DESIGN_INTERNAL_ERROR`; current source returns 404 for invalid/missing course progress, uses the Student auth responses, and maps database/model errors to 500. Catalog does not declare 400/422. |
| Current source | Rechecked 2026-11-27: route `/users/me/progress/{course_id}`, validator, query, and `CourseProgress` response model are registered in local Study Server source. Three focused route-level tests cover Student auth, query identity mapping, and aggregate projection with mocked DB reads; deployed runtime remains unverified. |

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21.md)
