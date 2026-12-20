---
title: "Response"
order: 4
dd_id: "033"
api_name: "Lấy đề bài/rule/deadline"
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

### `AssignmentDetail`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `str` | `required` |
| `course_id` | `str` | `required` |
| `title` | `str` | `required` |
| `description` | `str &#124; None` | `None` |
| `due_at` | `datetime &#124; None` | `None` |
| `max_score` | `Decimal` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:108` | `'DESIGN_RESOURCE_RETRIEVED'` | `assignment.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
