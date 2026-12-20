---
title: "Response"
order: 4
dd_id: "076"
api_name: "Thay đổi trạng thái khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `UpdateAdminCourseStatusEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `UpdateAdminCourseStatusEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `CoursePage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `CoursePage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[Course]` | `required` |
| `pagination` | `Pagination` | `required` |

### `Course`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `title` | `str` | `required` |
| `description` | `str &#124; None` | `None` |
| `thumbnail_url` | `str &#124; None` | `None` |
| `status` | `str` | `required` |
| `mentor` | `MentorSummary` | `required` |
| `category` | `CourseCategorySummary &#124; None` | `None` |

### `Pagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int` | `required` |
| `size` | `int` | `required` |
| `total` | `int` | `required` |
| `total_pages` | `int` | `required` |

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
| `view.py:210` | `'DESIGN_RESOURCE_UPDATED'` | `page.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
