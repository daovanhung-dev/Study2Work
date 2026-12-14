---
title: "Cover"
order: 0
dd_id: "98"
api_name: "Lấy đầy đủ thread + report detail"
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "Cover"
format: markdown
status: "SOURCE_BACKED_LOCAL_SCHEMA_UNAPPLIED"
---

# Study2Work — API Detail Design

## Lấy đầy đủ thread + report detail

| Thuộc tính | Giá trị |
|---|---|
| API ID | #98 |
| Method | `GET` |
| Endpoint | `/api/v1/admin/discussions/{discussion_id}` |
| Actor | Admin |
| Authentication | Bearer JWT |
| Request | Path `discussion_id:int64!`; không body/query |
| Direct response | `ApiEnvelope<Page<Discussion>>` |
| Success | HTTP 200 `DESIGN_RESOURCE_RETRIEVED` |
| Errors | 401 `DESIGN_AUTHENTICATION_REQUIRED`; 403 `DESIGN_ACCESS_DENIED`; 404 `DESIGN_RESOURCE_NOT_FOUND`; 500 `DESIGN_INTERNAL_ERROR` |
| DD status | Source-backed local implementation; report response contract remains partial |
| Runtime status | Wired; `status` maps from moderation_status and Admin can read soft-deleted detail; DB/deployment unverified |

## Implementation update — 2026-12-09

The current #98 route maps `discussions.moderation_status` to `Discussion.status` and keeps Admin detail/thread access when `deleted_at` is set. It still returns no report metadata and retains the source's content-derived title projection. API #97 hides tombstones. See [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) and [PLAN_RESULT.md](./PLAN_RESULT.md) for current limits.

## Mục đích

Đặc tả bước detail của AC-37 sau khi Admin chọn discussion từ queue #97. Sơ đồ yêu cầu đọc discussion, comments và reports; response catalog hiện chỉ mô tả `Page<Discussion>`, không có trường report.

## Ranh giới bằng chứng

- Catalog và AC-37 là contract/flow thiết kế; chưa có route hoặc runtime behavior.
- Legacy DDL có discussion self-reference, nhưng không có `title` hay discussion-report relation; live schema chưa xác minh.
- Page một phần tử và direct comments là proposal `DERIVED` theo API #42, không phải contract pagination được duyệt.
- Không thêm report fields vào `Discussion`; đọc [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) trước Final hoặc implementation.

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
