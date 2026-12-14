---
title: "Cover"
order: 0
dd_id: "97"
api_name: "Lấy reported discussions"
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "Cover"
format: markdown
status: "SOURCE_BACKED_LOCAL_SCHEMA_UNAPPLIED"
---

# Study2Work — API Detail Design

## Lấy reported discussions

| Thuộc tính | Giá trị |
|---|---|
| API ID | #97 |
| Method | `GET` |
| Endpoint | `/api/v1/admin/discussions/reported` |
| Actor | Admin |
| Authentication | Bearer JWT |
| Request | Query `reason?:string`, `severity?:string`, `page?:int32`; không body |
| Direct response | `ApiEnvelope<Page<Discussion>>` |
| Success | HTTP 200 `DESIGN_RESOURCE_RETRIEVED` |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 500 `DESIGN_INTERNAL_ERROR`; local 422 page validation `DERIVED` |
| DD status | Source-backed local implementation; report contract remains partial |
| Runtime status | Wired locally; excludes soft-deleted rows and maps moderation_status to Discussion.status; DB/deployment unverified |

## Implementation update — 2026-12-09

API #97 now excludes `discussions.deleted_at IS NOT NULL` and returns `moderation_status` as `Discussion.status`. #100's approved soft-delete retains reports; #98 retains Admin detail access to deleted Discussions. The route still does not return report metadata, and report ingestion/live schema remain unverified. See [PLAN_RESULT.md](./PLAN_RESULT.md).

## Mục đích

Đặc tả contract trực tiếp cho hàng đợi discussion được báo cáo theo AC-37, đồng thời ghi rõ chênh lệch giữa bước diagram “đọc reports + discussion summary” với response `Page<Discussion>` và schema vật lý hiện có.

## Ranh giới bằng chứng

- Catalog và AC-37 xác định contract/flow thiết kế; không chứng minh behavior runtime.
- Legacy DDL không có report relation hoặc cột `title`; implementation thêm Study-local `discussion_reports` migration fallback và title snippet fallback, đều `DERIVED`.
- Không thêm report fields vào response. Đọc [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) để xem các giả định `DERIVED`, report-ingest gap và live-schema giới hạn.
- Đọc [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) trước khi chuyển DD sang Final hoặc lập trình.

## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `Cover`
- Dimension: `A1:AN46`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `1`
- Số vùng merge: `40`

<details>
<summary>Danh sách vùng merge</summary>

- `O42:R42`
- `S42:Z42`
- `AA42:AD42`
- `AE42:AN42`
- `O43:R46`
- `S43:V46`
- `W43:Z46`
- `AA43:AD46`
- `AE43:AN46`
- `O40:R40`
- `S40:Z40`
- `AA40:AN40`
- `O41:R41`
- `S41:Z41`
- `AA41:AN41`
- `O38:R38`
- `S38:Z38`
- `AA38:AN38`
- `O39:R39`
- `S39:Z39`
- `AA39:AN39`
- `O36:R36`
- `S36:Z36`
- `AA36:AN36`
- `O37:R37`
- `S37:Z37`
- `AA37:AN37`
- `O34:R34`
- `S34:Z34`
- `AA34:AN34`
- `O35:R35`
- `S35:Z35`
- `AA35:AN35`
- `G14:AG20`
- `O32:R32`
- `S32:Z32`
- `AA32:AN32`
- `O33:R33`
- `S33:Z33`
- `AA33:AN33`

</details>

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 14 | `G14` | Tên Project　API design<br>Tên API |  |

</details>
