# ST-13 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## Current caller status — 2026-11-27

ST-13 calls #28 through Student Bearer, follows `quizId` changes, cancels stale
reads, and validates the exact success code, quiz shape and ID. The explicit
Start action calls #29 once; it requires `DESIGN_RESOURCE_CREATED`, an
`IN_PROGRESS` attempt and matching `quiz_id`, then routes using the returned
attempt ID. If client navigation fails after creation, the page retains a link
to that attempt. After status-0, 409, 5xx, or unreadable/mismatched #29 results,
the current page locks Start for that quiz in memory to avoid a blind duplicate
request. API #29 commits before constructing the success response and does not
return an existing attempt ID on 409, so this guard cannot recover across reloads.
#28 requires `quizzes.status='PUBLISHED'` and an `ACTIVE` enrollment for the
authenticated Student in the quiz course before reading questions/choices. API
#29 repeats the same gate before conflict lookup and within the attempt INSERT;
if it closes before insert, the API returns existing 404 without committing.
This is a DERIVED task-local interpretation of AC-16 and checked-in status
values, not product-owner approval. Focused #28/#29 server tests pass 23 cases.
Browser, live API/database and deployment runtime remain unverified. The
original #29 caller/order discrepancy and attempt recovery/limits remain open.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `ST-13-API-001` | #28 | `GET /api/v1/quizzes/{quiz_id}` | Load on route entry | Student Bearer; local source gates PUBLISHED + ACTIVE enrollment |
| `ST-13-API-002` | #29 | `POST /api/v1/quizzes/{quiz_id}/attempts` | Explicit Start | Student Bearer; local source repeats the same gate in lookup and INSERT |

## 2. Contract / source detail

- API refs trong inventory/source: #28 and #29
- Orchestration/data notes: current source uses GET #28 on entry and POST #29 only after explicit Start. Original ST-13/F05/ST-14 call-site/order disagreement remains in expected design; current code is not an owner approval. Ambiguous create outcomes lock the current page instance, but there is no API idempotency key or existing-attempt-ID recovery contract.
- BE/source status and gate: **IMPLEMENTATION PARTIAL; RUNTIME NOT VERIFIED:** client caller and server eligibility queries are wired locally; #29 conflict cannot resume an existing attempt because response has no existing attempt ID; UI still lacks history/limits/proctoring behavior claimed by the mockup. The task-local gate is DERIVED and needs owner confirmation before DD Final.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: Nguồn truy vết

- [Screen inventory, F05, API index, G-09](../../list_screen.md)
- [ST-13 plan](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_PLAN.md), [source PNG](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/screen.png), [source HTML](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/code.html)
- [API catalog](../../../../../docs/lists/list_api.md) — #28/#29; [AC-16 index](../../../../study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md), [AC-16 activity diagram](../../../../study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio)
- [API #28 DD](../../../../study-server/docs/dd/28_quizzes_detail/00_Cover.md), [#28 open questions](../../../../study-server/docs/dd/28_quizzes_detail/OPEN_QUESTIONS.md)
- [API #29 DD](../../../../study-server/docs/dd/29_quizzes_attempts/00_Cover.md), [#29 open questions](../../../../study-server/docs/dd/29_quizzes_attempts/OPEN_QUESTIONS.md)
- [Study route inventory](../../../../../.agents/server-study/apis/declared-routes.md), [current router](../../../../study-server/app/api/v1.py), [candidate DDL](../../../../../infra/postgres/study-server/DB.sql)
- [Study Web status](../../../../../.agents/web-work/study/INDEX.md), [Study Web design guide](../../../../../.agents/web-study/design.md)
- [ST-14 source folder](../../screen_stitch/03_student/ST-14_lam-bai-kiem-tra), [ST-12 DD precedent](../../screen_stitch/03_student/ST-12_tai-lieu-kem-bai-hoc/ST-12.md)

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13.md)
