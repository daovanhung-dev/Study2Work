---
title: "Response"
order: 4
dd_id: "058"
api_name: "Lấy support requests"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetMentorSupportRequestsEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetMentorSupportRequestsEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `list[SupportRequestResponse]` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `SupportRequestResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `course_id` | `Int64` | `required` |
| `student` | `UserSummaryResponse` | `required` |
| `status` | `str` | `required` |
| `messages` | `list[SupportMessageResponse]` | `required` |
| `created_at` | `datetime` | `required` |
| `resolved_at` | `datetime &#124; None` | `None` |

### `UserSummaryResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `full_name` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |

### `SupportMessageResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `author` | `UserSummaryResponse` | `required` |
| `content` | `str` | `required` |
| `attachments` | `list[UploadAssetResponse]` | `required` |
| `created_at` | `datetime` | `required` |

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
| `view.py:301` | `'DESIGN_RESOURCE_RETRIEVED'` | `[item.model_dump(mode='json', exclude_none=True) for item in envelope.data]` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
