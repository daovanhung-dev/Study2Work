---
title: "Response"
order: 4
dd_id: "098"
api_name: "Lấy đầy đủ thread + report detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminDiscussionDetailEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminDiscussionDetailEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminDiscussionDetailPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminDiscussionDetailPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[AdminDiscussionDetail]` | `required` |
| `pagination` | `Pagination` | `required` |

### `AdminDiscussionDetail`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `PositiveInt64` | `required` |
| `course_id` | `PositiveInt64` | `required` |
| `title` | `str` | `required` |
| `content` | `str` | `required` |
| `author` | `AdminDiscussionAuthor` | `required` |
| `status` | `str` | `required` |
| `comments` | `list[AdminDiscussionComment]` | `required` |

### `Pagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int` | `required` |
| `size` | `int` | `required` |
| `total` | `int` | `required` |
| `total_pages` | `int` | `required` |

### `AdminDiscussionAuthor`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `PositiveInt64` | `required` |
| `full_name` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |

### `AdminDiscussionComment`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `PositiveInt64` | `required` |
| `discussion_id` | `PositiveInt64` | `required` |
| `content` | `str` | `required` |
| `author` | `AdminDiscussionAuthor` | `required` |
| `created_at` | `datetime` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:296` | `'DESIGN_RESOURCE_RETRIEVED'` | `page.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
