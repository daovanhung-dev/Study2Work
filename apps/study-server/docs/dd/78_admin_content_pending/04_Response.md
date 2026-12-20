---
title: "Response"
order: 4
dd_id: "078"
api_name: "Lấy pending content"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminPendingContentsEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminPendingContentsEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminPendingContentsPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminPendingContentsPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[ContentResponse]` | `required` |
| `pagination` | `Pagination` | `required` |

### `ContentResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `course_id` | `Int64` | `required` |
| `content_type` | `str` | `required` |
| `title` | `str` | `required` |
| `payload` | `dict[str, Any]` | `required` |
| `status` | `str` | `required` |
| `parent_id` | `Int64 &#124; None` | `None` |
| `order` | `Int32` | `required` |

### `Pagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int` | `required` |
| `size` | `int` | `required` |
| `total` | `int` | `required` |
| `total_pages` | `int` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:198` | `'DESIGN_RESOURCE_RETRIEVED'` | `page_data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
