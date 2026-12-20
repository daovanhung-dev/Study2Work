---
title: "Response"
order: 4
dd_id: "026"
api_name: "Lấy tài nguyên đính kèm"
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

### `LessonResources`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `course_id` | `int` | `required` |
| `title` | `str` | `required` |
| `content` | `str &#124; None` | `None` |
| `video_url` | `str &#124; None` | `None` |
| `order` | `int` | `required` |
| `status` | `str` | `required` |
| `resources` | `list[ResourceItem]` | `[]` |

### `ResourceItem`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `name` | `str` | `required` |
| `type` | `str` | `required` |
| `url` | `str &#124; None` | `None` |
| `lesson_id` | `int &#124; None` | `None` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:83` | `'DESIGN_RESOURCE_RETRIEVED'` | `response_model.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500`, `403` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
