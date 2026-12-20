---
title: "Response"
order: 4
dd_id: "065"
api_name: "Lấy tiến độ toàn lớp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetMentorCourseProgressEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetMentorCourseProgressEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `MentorStudentProgressPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `MentorStudentProgressPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[MentorStudentProgress]` | `required` |
| `pagination` | `ProgressPagination` | `required` |

### `MentorStudentProgress`

| Field | Type | Default/requiredness |
|---|---|---|
| `student` | `ProgressStudentSummary` | `required` |
| `completed_lessons` | `NonNegativeInt32` | `required` |
| `total_lessons` | `NonNegativeInt32` | `required` |
| `progress_percent` | `Annotated[int, Field(strict=True, ge=0, le=100)]` | `required` |

### `ProgressPagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `Annotated[int, Field(strict=True, ge=1)]` | `required` |
| `size` | `NonNegativeInt32` | `required` |
| `total` | `NonNegativeInt32` | `required` |
| `total_pages` | `Annotated[int, Field(strict=True, ge=0)]` | `required` |

### `ProgressStudentSummary`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `PositiveInt64` | `required` |
| `full_name` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:211` | `'DESIGN_RESOURCE_RETRIEVED'` | `page.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `404`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
