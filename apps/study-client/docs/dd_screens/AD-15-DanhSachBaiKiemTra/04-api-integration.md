# AD-15 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `AD-15-API-001` | #87 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #87
- Orchestration/data notes: Angular route/page/service/spec calls local #87 with `q`, exact `course`/`status`, and `page`; it consumes `Page<Quiz>` and renders only fields in the local projection. `q` is a user-authorized DERIVED substring search over quiz name only; quiz code and unsupported columns remain absent.
- BE/source status and gate: **R** local #87 route/module/query/model/test source and Angular caller; API DD Draft. **DD BLOCKED; IMPLEMENTATION PARTIAL SOURCE:** catalog singleton vs local Page, AC-35 permission vs `ADMIN`, legacy BIGINT vs V1-PILOT UUID/live schema remain open; **RUNTIME NOT VERIFIED**.

### Current client/API source — 2026-11-20

`AD15Page` calls `AD15ApiService.getQuizzes`; the service requests `STUDY_SERVER_APIS.API_087` through `AdminApiService` and `adminQueryParams`. Blank query values are omitted. Local server source validates the Admin role before query/DB, applies a name search plus exact course/status filters, returns fixed-size Page metadata and only the five fields used by the page. This verifies the checked-out source path, not the direct catalog contract or a live database.
- Manual refresh repeats this same #87 request with the applied `q/course/status/page` query; search clears pagination back to page 1.
- Contract sources and discrepancies are preserved in the source excerpts below.

### User-authorized derived search — 2026-12-14

- The user authorized end-to-end implementation with practical inferences. API #87 now accepts optional `q`, trims surrounding whitespace, ignores blank values, and searches `quizzes.name` using a case-insensitive literal substring. `%`, `_`, and the escape character are escaped before binding; the same predicate is used for count and page queries. Search is capped at 120 characters after trimming, with the Admin guard still running first.
- The prototype says “name or code”, but the checked-out Quiz schema/projection has no code field, so the UI searches only by title/name and says so. This is a local DERIVED implementation choice; the direct catalog and API DD remain Draft and do not gain owner approval from the implementation instruction.

### Trích từ DD nguồn: API #87 — contract đối chiếu

| Thành phần | Catalog/API DD trực tiếp | Local source #87 | Quyết định cho AD-15 |
|---|---|---|---|
| Request | `GET /api/v1/admin/quizzes`; Bearer JWT/Admin; query trực tiếp `course:int64`, `status:string`, `page:int32`; không body. | Route chuyển raw `q`, `course`, `status`, `page`; `q` là optional DERIVED substring search trong `quizzes.name`, tối đa 120 ký tự sau trim, sau shared `ADMIN` guard. | Người dùng đã ủy quyền nối search end-to-end; không tìm code vì Quiz không có trường code được cung cấp. Size/sort không thêm. |
| Response | Catalog khai báo `ApiEnvelope<Quiz>`; API DD #87 còn `Draft — Needs Confirmation`. | Envelope thành công gồm `success`, `businessCode`, `message`, `data`, `meta`, `traceId`; `data` là `Page<Quiz>` với `items` và `pagination`. `businessCode=DESIGN_RESOURCE_RETRIEVED`; message phụ thuộc có item hay rỗng. | Cardinality catalog/AC và source chưa thống nhất; client không được chốt mapping list trước khi có quyết định. |
| Local query | Không nêu page size/default/order/status enum hoặc search trong catalog. | `q` trim, bỏ trống thì không lọc, tìm chuỗi con không phân biệt hoa thường trên `quizzes.name`; wildcard `%`, `_`, `!` được escape; count/list dùng predicate chung. `course` là signed int64; `page` signed int32 >=1, mặc định 1; `status` giữ nguyên chuỗi; loại `DELETED`; size 20; `id ASC`; không commit. | `q` là DERIVED theo user authorization, không phải catalog-approved contract. |
| Local projection | Catalog gọi kiểu `Quiz` nhưng chưa giải quyết yêu cầu page/list. | Mỗi item có `id`, `course_id`, `title`, nullable `duration_minutes`, `passing_score` dạng decimal string, `questions=[]`. | Không có quiz code, course title, question count, status; không suy ra các giá trị này. |
| Lỗi | Catalog: 401/403/500. | 401 `DESIGN_AUTHENTICATION_REQUIRED`, 403 `DESIGN_ACCESS_DENIED`, lỗi query/projection 500 `DESIGN_INTERNAL_ERROR`; invalid `q` dài hơn 120 ký tự hoặc `course`/`page` sai trả 422 `DESIGN_VALIDATION_ERROR` sau auth, trước DB. | 422 và `q` là local DERIVED behavior chưa có trong catalog; PostgreSQL/live behavior chưa xác minh. |
| Empty/page | Catalog không quy định chi tiết. | Empty hoặc page vượt tổng trả 200; `total_pages=0` khi total=0; message `No quizzes found.` | Không đồng nhất `0/0` của prototype với trạng thái lỗi hoặc “chưa đồng bộ”. |

### Trích từ DD nguồn: Nguồn truy vết chính

- `apps/study-client/docs/list_screen.md` row 73, §8.1 và reverse index #087.
- AC-35: `apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio` và `apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md`.
- API catalog: `docs/lists/list_api.md`, API #87. API DD #87 hiện `Draft — Needs Confirmation`.
- Local API: `apps/study-server/app/api/v1.py`; `apps/study-server/app/modules/admin/api_87_admin_quizzes_list/` (view, models, query, validate) và `apps/study-server/tests/modules/admin/api_87_admin_quizzes_list/test_admin_quizzes_list.py`.
- Candidate schema: `infra/postgres/study-server/DB.sql`; source này không xác nhận live schema/deployment. Study Web design target: `.agents/web-study/design.md`.

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/05_admin/AD-15_danh-sach-bai-kiem-tra/AD-15.md)

### Current client/API source — 2026-11-21

AD15Page requires #87 businessCode DESIGN_RESOURCE_RETRIEVED and validates the current local Page<Quiz> response, including the requested-page echo and fixed size 20. It detects count/list disagreement after that shape check, keeps returned quiz rows, suppresses potentially stale totals/pagination, and provides same-query/page retry. The direct catalog still declares Quiz rather than Page<Quiz>; this client guard does not settle that discrepancy or the permission/live-schema gates.
