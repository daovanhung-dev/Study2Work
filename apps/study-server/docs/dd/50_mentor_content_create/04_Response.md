---
title: "Response"
order: 4
dd_id: "050"
api_name: "Tạo nội dung mới Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `201` |
| Response model | `CreateContentEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `CreateContentEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `ContentResponse` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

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

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:218` | `'DESIGN_RESOURCE_CREATED'` | `response_data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_CREATED` |
| `error_response` | `500`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
