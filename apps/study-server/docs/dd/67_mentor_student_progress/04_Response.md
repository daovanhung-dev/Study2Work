---
title: "Response"
order: 4
dd_id: "067"
api_name: "Lấy tiến độ Student"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetMentorStudentProgressEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetMentorStudentProgressEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `StudentCourseProgress` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `StudentCourseProgress`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'})]` | `required` |
| `student` | `ProgressStudentSummary` | `required` |
| `summary` | `StudentCourseProgressSummary` | `required` |
| `lessons` | `list[StudentLessonProgress]` | `required` |

### `ProgressStudentSummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'})]` | `required` |
| `full_name` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |

### `StudentCourseProgressSummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `completed_lessons` | `Annotated[int, Field(strict=True, ge=0, le=2 ** 31 - 1)]` | `required` |
| `total_lessons` | `Annotated[int, Field(strict=True, ge=0, le=2 ** 31 - 1)]` | `required` |
| `progress_percent` | `Annotated[int, Field(strict=True, ge=0, le=100)]` | `required` |

### `StudentLessonProgress`

| Field | Type | Default/requiredness |
|---|---|---|
| `lesson_id` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'})]` | `required` |
| `title` | `str` | `required` |
| `order` | `Annotated[int, Field(strict=True)]` | `required` |
| `progress_status` | `Literal['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']` | `required` |
| `progress_percent` | `Annotated[int, Field(strict=True, ge=0, le=100)]` | `required` |
| `last_accessed_at` | `datetime &#124; None` | `required` |
| `completed_at` | `datetime &#124; None` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:278` | `'DESIGN_RESOURCE_RETRIEVED'` | `data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `404`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
