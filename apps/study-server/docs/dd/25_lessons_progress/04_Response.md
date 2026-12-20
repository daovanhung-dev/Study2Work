---
title: "Response"
order: 4
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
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

### `LessonResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `course_id` | `int` | `required` |
| `title` | `str` | `required` |
| `content` | `str &#124; None` | `None` |
| `video_url` | `str &#124; None` | `None` |
| `order` | `int` | `required` |
| `status` | `str` | `required` |
| `position` | `int` | `0` |
| `progress_percent` | `int` | `0` |
| `completed` | `bool` | `False` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:279` | `'DESIGN_RESOURCE_UPDATED'` | `data.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `404`, `422`, `403`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_VALIDATION_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
