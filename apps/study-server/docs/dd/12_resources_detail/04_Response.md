---
title: "Response"
order: 4
dd_id: "012"
api_name: "Lấy metadata / signed URL"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `dict[str, Any]` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `ResourceDetail`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `name` | `str` | `required` |
| `type` | `str` | `required` |
| `url` | `str` | `required` |
| `visibility` | `Literal['PUBLIC', 'PRIVATE']` | `required` |
| `lesson_id` | `int &#124; None` | `None` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:136` | `'DESIGN_RESOURCE_RETRIEVED'` | `resource.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500`, `403`, `503` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
