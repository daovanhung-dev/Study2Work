---
title: "Data Mapping"
order: 5
dd_id: "101"
api_name: "Lấy KPI tổng quan"
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "3. Data mapping"
format: markdown
status: "Draft — Needs Confirmation"
---

# Data Mapping

## Flow xử lý data

```text
Admin Bearer principal -> shared `ADMIN` role guard -> optional date parse/default -> four local read-only count queries -> four candidate `ImpactMetric` records -> summary envelope; KPI/date/report-permission meanings remain unapproved `DERIVED` behavior
```

## 0. Xác thực và quyền

- Đọc Bearer JWT từ `Authorization` theo contract.
- Yêu cầu Admin/report permission theo catalog và AC-38.
- Current #101 source calls `validate_current_user_request(..., role="ADMIN")` before date parsing or DB access; this is a role guard, not a separately approved report permission policy.
- Không nhận role, user ID hoặc scope từ query.

| Target table/API | Column/Field | Condition/Value | Remarks |
|---|---|---|---|
| Admin principal | JWT claims/role | `ADMIN` | Catalog requires Admin; current source applies shared guard; report-specific permission remains unconfirmed |

## 1. Validate request và xác định period

- `from`: optional calendar date theo catalog.
- `to`: optional calendar date theo catalog.
- Không có body/path parameter.
- Current local source implements the effective window: both bounds inclusive; neither bound means the last 30 Vietnam-calendar days through today; only `from` means `from` through today; only `to` means 30 inclusive days ending at `to`. Each default/boundary remains `DERIVED` and unapproved.
- Current source maps invalid dates and `from > to` to 422 `DESIGN_VALIDATION_ERROR`; the catalog does not declare 422. Maximum span is not implemented, and the approved error mapping remains unresolved.

## 2. Aggregate candidate metrics

Current local source runs four independent `COUNT(*)` queries with inclusive `DATE(column) BETWEEN :from_date AND :to_date` bounds. The mapping/population is implemented but remains `DERIVED`; checked-in SQL and fake-session tests do not verify live schema.

### Q1 — User records created

| Thuộc tính | Candidate mapping |
|---|---|
| Base table | Legacy `users` |
| Selected value | `COUNT(*)` |
| Date column | `users.created_at` |
| Predicate | `DATE(users.created_at) BETWEEN :effective_from AND :effective_to` |
| Population | Tất cả role/status; không lọc |
| Result key | `user_records_created` |
| Empty source | `0`, serialize thành `"0"` |
| Basis | Current local source uses this mapping; metric/filters remain DERIVED; live schema unverified. |

### Q2 — Course records created

| Thuộc tính | Candidate mapping |
|---|---|
| Base table | Legacy `courses` |
| Selected value | `COUNT(*)` |
| Date column | `courses.created_at` |
| Predicate | `DATE(courses.created_at) BETWEEN :effective_from AND :effective_to` |
| Population | Tất cả status; không lọc |
| Result key | `course_records_created` |
| Empty source | `0`, serialize thành `"0"` |
| Basis | Current local source uses this mapping; metric/filters remain DERIVED; live schema unverified. |

### Q3 — Enrollment records created

| Thuộc tính | Candidate mapping |
|---|---|
| Base table | Legacy `enrollments` |
| Selected value | `COUNT(*)` |
| Date column | `enrollments.enrolled_at` |
| Predicate | `DATE(enrollments.enrolled_at) BETWEEN :effective_from AND :effective_to` |
| Population | Tất cả status; mỗi row là một record, không deduplicate user/course |
| Result key | `enrollment_records_created` |
| Empty source | `0`, serialize thành `"0"` |
| Basis | Current local source uses this mapping; metric/filters remain DERIVED; live schema unverified. |

### Q4 — Discussion records created

| Thuộc tính | Candidate mapping |
|---|---|
| Base table | Legacy `discussions` |
| Selected value | `COUNT(*)` |
| Date column | `discussions.created_at` |
| Predicate | `DATE(discussions.created_at) BETWEEN :effective_from AND :effective_to` |
| Population | Topic và reply rows; không lọc status/parent |
| Result key | `discussion_records_created` |
| Empty source | `0`, serialize thành `"0"` |
| Basis | Current local source uses this mapping; metric/filters remain DERIVED; live schema unverified. |

### Q5 — Pilot report snapshot alternative

- Pilot `report_snapshots` có `report_code`, `period_start`, `period_end`, `dimension_hash`, `dimensions`, `metrics`, `source_high_watermark`, `calculation_version`, `generated_at`.
- Không viết query executable vì code, period alignment, dimension policy, metric JSON schema/version và live availability chưa được xác định.
- Không map pilot UUID `id` thành domain ID, và không coi table này là runtime writer/source chỉ vì DDL tồn tại.

## 3. Build `Report`

| Response field | Candidate source/transform | Status |
|---|---|---|
| `period.from` | `effective_from` | Field DIRECT; date default DERIVED |
| `period.to` | `effective_to` | Field DIRECT; date default DERIVED |
| `metrics[].key` | Four proposed stable keys | DERIVED |
| `metrics[].value` | Independent `COUNT(*)` → decimal string | Type DIRECT; formula DERIVED |
| `metrics[].label` | Vietnamese display label | DIRECT type; label DERIVED |
| `generated_at` | Clock at report assembly | Current source uses `datetime.now(UTC)`; clock policy/consistency remains DERIVED |
| `businessCode` | Catalog literal | DIRECT `DESIGN_RESOURCE_RETRIEVED` |
| `traceId` | Request trace context | Common API guideline |

## 4. Error branches

- 401 `DESIGN_AUTHENTICATION_REQUIRED` — Bearer authentication failure per catalog contract.
- 403 `DESIGN_ACCESS_DENIED` — Admin/report permission failure per catalog contract.
- 500 `DESIGN_INTERNAL_ERROR` — unexpected report/query failure per catalog contract.
- Current source returns 422 `DESIGN_VALIDATION_ERROR` for date parse/reversed-range failures; this behavior is absent from the catalog and remains an open contract discrepancy.
- Chi tiết xem [06_Error.md](./06_Error.md).

## 5. Mutation and consistency

- API #101 is read-only; it does not INSERT or UPDATE `report_snapshots`.
- Four independent aggregates may observe different commits unless they share a consistent DB snapshot; transaction/isolation rule is `SOURCE_REQUIRED`.
- Cache/freshness, retry, maximum date span and metric calculation version are not specified.

## Request Usage Matrix

| Request item | Source | Use | Rule/status |
|---|---|---|---|
| `Authorization` | Bearer JWT header | Authenticate Admin | Current local source uses the shared `ADMIN` guard; dedicated report permission remains unresolved |
| `from` | Optional query date | Effective lower bound for Q1–Q4 | DIRECT field; default DERIVED |
| `to` | Optional query date | Effective upper bound for Q1–Q4 | DIRECT field; default DERIVED |
| Body | None | No use | DIRECT |

## Query Matrix

| Query ID | Type | Base table | Column/result | Filter | Purpose/status |
|---|---|---|---|---|---|
| Q1 | SELECT COUNT | `users` | `created_at`, count | Effective date range | Candidate registration-record KPI; DERIVED |
| Q2 | SELECT COUNT | `courses` | `created_at`, count | Effective date range | Candidate course-record KPI; DERIVED |
| Q3 | SELECT COUNT | `enrollments` | `enrolled_at`, count | Effective date range | Candidate enrollment-record KPI; DERIVED |
| Q4 | SELECT COUNT | `discussions` | `created_at`, count | Effective date range | Candidate discussion-record KPI; includes replies; DERIVED |
| Q5 | SELECT candidate | Pilot `report_snapshots` | `report_code`, period, dimensions, metrics, generated_at | No approved selector/mapping | Alternative only; SOURCE_REQUIRED |

## Mutation Matrix

| Mutation ID | Operation | Target table | Record condition | Fields | Value sources | Audit | Transaction | Failure behavior |
|---|---|---|---|---|---|---|---|---|
| — | None | N/A | Read-only API | No writes | N/A | N/A | Read consistency TBD | Catalog 401/403/500; local date validation also returns non-catalog 422 |

## Response Source Matrix

| Response field | Type | Source type | Table/column or generator | Transform | Null/empty rule | Gap |
|---|---|---|---|---|---|---|
| `success` | boolean | Envelope | Response branch | `true` on success | Non-null | Shared convention |
| `businessCode` | string | Catalog | N/A | Fixed `DESIGN_RESOURCE_RETRIEVED` | Non-null | DIRECT |
| `message` | string | Application | N/A | Safe message | Non-null | Exact text unspecified |
| `data.period.from` | date | Query/default | `from` or effective-range rule | Effective lower date | Non-null | Default DERIVED |
| `data.period.to` | date | Query/default | `to` or effective-range rule | Effective upper date | Non-null | Default DERIVED |
| `data.metrics[].key` | string | Derived label | Four keys returned by current local source | Stable strings | Non-null | Key list remains DERIVED/unapproved |
| `data.metrics[].value` | decimal-string | Aggregate | Current Q1–Q4 `COUNT(*)` results | Decimal string | Current empty count serializes as `"0"`; count formula/population remains DERIVED |
| `data.metrics[].label` | string | Derived label | Current local Vietnamese labels | Plain label | Non-null | Labels remain DERIVED/unapproved |
| `data.generated_at` | date-time | Clock | Current report assembly clock | ISO-8601 UTC from `datetime.now(UTC)` | Non-null | Clock/consistency policy remains DERIVED |
| `meta` | object | Envelope | N/A | Empty object candidate | Non-null | Endpoint metadata unspecified |
| `traceId` | uuid | Request context | Trace helper | Propagate request trace | Non-null | Common guideline |
---
## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `3. Data mapping`
- Dimension: `B1:BB61`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `63`
- Số vùng merge: `0`

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 2 | `B2` | Flow xử lý data |  |
| 4 | `D4` | 0. |  |
| 4 | `E4` | Check quyền |  |
| 5 | `E5` | ・ |  |
| 5 | `F5` | Thực hiện check quyền |  |
| 6 | `E6` | ・ |  |
| 6 | `F6` | Get count khi get data từ … |  |
| 7 | `G7` | Table get |  |
| 7 | `K7` | : |  |
| 8 | `G8` | Conditions |  |
| 8 | `K8` | : |  |
| 10 | `E10` | ・ |  |
| 10 | `F10` | Trường hợp giá trị get được lớn hơn 0, thực hiện các xử lý tiếp theo |  |
| 11 | `E11` | ・ |  |
| 11 | `F11` | Trường hợp giá trị get được bằng 0, trả về status 2 |  |
| 13 | `D13` | 1. |  |
| 13 | `E13` | validate data input |  |
| 14 | `F14` | refer sheet [４．Error] |  |
| 16 | `D16` | 2. |  |
| 16 | `E16` | Get thông tin… |  |
| 18 | `F18` | Table get |  |
| 18 | `K18` | Column get |  |
| 18 | `P18` | Chú thích |  |
| 18 | `U18` | Remarks |  |
| 29 | `F29` | Target table / join condition |  |
| 30 | `F30` | Target table |  |
| 30 | `N30` | Join condition |  |
| 30 | `AL30` | 結合種類 |  |
| 31 | `F31` | txn_ams_t0320 AS a |  |
| 32 | `F32` | txn_amm_v0002 AS b |  |
| 32 | `N32` | ON a . chy_typ = b . kbn_typ AND b . dmin_cd = A AND b . kbnknr_cd = 001 |  |
| 32 | `AL32` | LEFT JOIN |  |
| 33 | `F33` | txn_amm_v0002 AS c |  |
| 33 | `N33` | ON a . chy_typ = c . kbn_typ AND c . dmin_cd = A AND c . kbnknr_cd = Z02 |  |
| 33 | `AL33` | LEFT JOIN |  |
| 35 | `F35` | ・ |  |
| 35 | `G35` | Điều kiện get data |  |
| 37 | `F37` | ・ |  |
| 37 | `G37` | Điều kiện sort |  |
| 41 | `D41` | 3. |  |
| 41 | `E41` | Insert/Update thông tin … |  |
| 42 | `E42` | Update table…. |  |
| 43 | `E43` | ・ |  |
| 43 | `F43` | Items update |  |
| 44 | `F44` | ・ |  |
| 44 | `G44` | Refer sheet [xxxx] |  |
| 45 | `E45` | ・ |  |
| 45 | `F45` | Điều kiện get data |  |
| 46 | `F46` | ・ |  |
| 46 | `G46` | auth_user. id = user hiện tại theo token |  |
| 48 | `D48` | 4. |  |
| 48 | `E48` | check kết quả execute query  |  |
| 49 | `E49` | 1. Thành công |  |
| 50 | `F50` | HTTPStatus = 200 |  |
| 51 | `F51` | Trả về kết quả status = 1 |  |
| 52 | `E52` | 2. Lỗi hệ thống phát sinh |  |
| 53 | `F53` | HTTPStatus = 500 |  |
| 54 | `F54` | Trả về kết quả status = 2 |  |
| 55 | `E55` | 3. Validate lỗi |  |
| 56 | `F56` | HTTPStatus = 400 |  |
| 57 | `F57` | Trả về kết quả status = 2 |  |
| 58 | `E58` | 4. Ngoài trường hợp trên |  |
| 59 | `F59` | Trả về kết quả status = 2 |  |

</details>
