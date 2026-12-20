---
title: "Response"
order: 4
dd_id: "079"
api_name: "Lấy chi tiết content và metadata review"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminContentEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminContentEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminContentDetailResponse` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminContentDetailResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `lesson_preview` | `AdminLessonPreviewResponse &#124; None` | `None` |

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

### `AdminLessonPreviewResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `course_id` | `int` | `required` |
| `title` | `str` | `required` |
| `content` | `str &#124; None` | `required` |
| `video_url` | `str &#124; None` | `required` |
| `order` | `int` | `required` |
| `status` | `str` | `required` |
| `assets` | `list[AdminLessonAssetResponse]` | `required` |

### `AdminLessonAssetResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `str` | `required` |
| `name` | `str` | `required` |
| `url` | `str` | `required` |
| `content_type` | `str` | `required` |
| `size_bytes` | `int` | `required` |
| `status` | `str` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:291` | `'DESIGN_RESOURCE_RETRIEVED'` | `{**content.model_dump(mode='json'), 'lesson_preview': lesson_preview.model_dump(mode='json') if lesson_preview else None}` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `404` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
