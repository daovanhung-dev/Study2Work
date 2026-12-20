---
title: "Response"
order: 4
dd_id: "020"
api_name: "Lấy danh sách khóa học đã đăng ký"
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

### `CourseSummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `int` | `required` |
| `name` | `str` | `required` |
| `description` | `str &#124; None` | `None` |
| `thumbnail_url` | `str &#124; None` | `None` |
| `course_status` | `str &#124; None` | `None` |
| `enrollment_status` | `str` | `required` |
| `enrolled_at` | `datetime` | `required` |
| `category` | `CourseCategorySummary &#124; None` | `None` |

### `MentorSummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `full_name` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |

### `CourseCategorySummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `name` | `str` | `required` |
| `slug` | `str` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:64` | `'DESIGN_RESOURCE_RETRIEVED'` | `result.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
