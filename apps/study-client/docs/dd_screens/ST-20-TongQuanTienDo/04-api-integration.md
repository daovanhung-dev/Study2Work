# ST-20 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## Current caller status — 2026-12-15

ST20 requests #21 with `aggregate=true`, validates its returned course rows,
loads #20 ACTIVE course-summary pages to join names and reads recorded #38
awards independently. A missing or failed #20 name match leaves the #21 row
visible by course ID with a synchronization notice. Progress, course names and
awards can retry independently. The UI displays only source fields and does
not calculate an overall KPI. The current #21 aggregate handler and the Draft
API DD/catalog response projection differ; this source use does not close the
OPEN contract. Live API/database behavior is not verified.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `ST-20-API-001` | #21 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `ST-20-API-002` | #20 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `ST-20-API-003` | #38 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs in current caller source: #20, #21, #38; catalog/DD excerpts below preserve the older #21 contract.
- Orchestration/data notes: #21 aggregate, paginated #20 name join and #38 awards load independently; no client-wide KPI is computed.
- Current source: #20 paginated course summaries, #21 aggregate per-course rows, and #38 recorded awards have callers and route/module/query/test source. API #21 catalog/DD projection and AC-18 orchestration remain OPEN; browser/live API/DB runtime is not verified.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: Nguồn truy vết

- [Inventory / ST-20 / F07](../../list_screen.md)
- [Original PNG](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/screen.png), [HTML companion](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/code.html), [HTML render](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/screen_rendered.png), [annotated image](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/screen_annotated.png), [marker map](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20_markers.json), [plan](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20_PLAN.md)
- [API catalog](../../../../../docs/lists/list_api.md)
- [API #21 overview](../../../../study-server/docs/dd/21_users_me_progress/02_Overview.md), [open questions](../../../../study-server/docs/dd/21_users_me_progress/OPEN_QUESTIONS.md)
- [API #38 overview](../../../../study-server/docs/dd/38_users_me_achievements/02_Overview.md), [open questions](../../../../study-server/docs/dd/38_users_me_achievements/OPEN_QUESTIONS.md)
- [AC-18 diagram](../../../../study-server/docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio), [AC/API index](../../../../study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md)
- [Progress table design](../../../../study-server/docs/diagrams/DB_UNICA_TABLES.md), [candidate DDL](../../../../../infra/postgres/study-server/DB.sql)
- [Current Study route inventory](../../../../../.agents/server-study/apis/declared-routes.md), [Study Web design target](../../../../../.agents/web-study/design.md)

### Trích từ DD nguồn: A.4. API contract và trạng thái source

| Thuộc tính | API #21 — user progress |
|---|---|
| Method / endpoint | `GET /api/v1/users/me/progress` |
| Authentication / authorization | Student Bearer JWT theo catalog; user scope phải lấy từ principal/token phía server, không nhận user ID do client tự chọn. Access policy chưa có runtime source. |
| Path / query | Không có path param. Query trong catalog: `course_id list hoặc aggregate?:string` — cú pháp, kiểu, cardinality và mutual exclusivity chưa được xác định. |
| Headers / body | Authorization Bearer theo thiết kế; không khai báo request body hoặc header nghiệp vụ khác. |
| Success | HTTP 200, `DESIGN_RESOURCE_RETRIEVED`, `ApiEnvelope<UserProfile>`. Không có progress fields trong `UserProfile` đã tra cứu; mapping đang bị chặn. |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 500 `DESIGN_INTERNAL_ERROR`. Catalog không khai báo 404/422. |
| Current source status | Route/module/query/test exist; aggregate is the current handler default and `aggregate=false` is the legacy profile branch. The API DD remains Draft/Needs Confirmation; runtime is not verified. |

| Thuộc tính | API #38 — achievements |
|---|---|
| Method / endpoint | `GET /api/v1/users/me/achievements` |
| Authentication / authorization | Student Bearer JWT theo catalog; user scope phải do server suy ra từ principal. |
| Path / query | Không có path param. `course_id:int64` optional; semantics khóa không có trong danh sách/không thuộc user chưa được chốt. Không khai báo `page`, `size` hoặc `sort`. |
| Headers / body | Authorization Bearer theo thiết kế; không khai báo request body hoặc header nghiệp vụ khác. |
| Success | HTTP 200, `DESIGN_RESOURCE_RETRIEVED`, `ApiEnvelope<Page<Achievement>>`. Shape Page chi tiết và page defaults chưa được đặc tả tại request. |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 500 `DESIGN_INTERNAL_ERROR`. Catalog không khai báo 404/422. |
| Current source status | Route/module/query/test exist for recorded awards. API DD remains Draft/Needs Confirmation; award policy/source is unconfirmed and runtime is not verified. |

Retry is implemented in the current screen source. Timeout, cache TTL, deduplication and new parse-error business codes remain unspecified by the API DD; no new API behavior is inferred.

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md)
