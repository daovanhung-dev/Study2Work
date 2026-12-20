---
title: "Response"
order: 4
dd_id: "054"
api_name: "Lấy submissions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetMentorSubmissionsEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetMentorSubmissionsEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `SubmissionPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `SubmissionPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[SubmissionResponse]` | `required` |
| `pagination` | `Pagination` | `required` |

### `SubmissionResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `assignment_id` | `Int64` | `required` |
| `user_id` | `Int64` | `required` |
| `content` | `str &#124; None` | `None` |
| `files` | `list[UploadAssetResponse]` | `required` |
| `status` | `str` | `required` |
| `submitted_at` | `datetime` | `required` |
| `score` | `str &#124; None` | `None` |
| `feedback` | `str &#124; None` | `None` |

### `Pagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int` | `required` |
| `size` | `int` | `required` |
| `total` | `int` | `required` |
| `total_pages` | `int` | `required` |

### `UploadAssetResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `str` | `required` |
| `name` | `str` | `required` |
| `url` | `str` | `required` |
| `content_type` | `str` | `required` |
| `size_bytes` | `int` | `required` |
| `status` | `str` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:220` | `'DESIGN_RESOURCE_RETRIEVED'` | `data.data.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
