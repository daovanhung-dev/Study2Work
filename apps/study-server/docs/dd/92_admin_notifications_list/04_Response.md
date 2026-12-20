---
title: "Response"
order: 4
dd_id: "092"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminNotificationsEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminNotificationsEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminNotificationsPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminNotificationsPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[AdminNotificationResponse]` | `required` |
| `pagination` | `Pagination` | `required` |

### `AdminNotificationResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `PositiveInt64` | `required` |
| `title` | `str` | `required` |
| `content` | `str` | `required` |
| `channels` | `list[NotificationChannel]` | `required` |
| `status` | `NotificationStatus` | `required` |
| `read_at` | `datetime &#124; None` | `None` |
| `scheduled_at` | `datetime &#124; None` | `None` |
| `created_at` | `datetime` | `required` |

### `Pagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int` | `required` |
| `size` | `int` | `required` |
| `total` | `int` | `required` |
| `total_pages` | `int` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:248` | `'DESIGN_RESOURCE_RETRIEVED'` | `page.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500`, `503` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
