---
title: "Response"
order: 4
dd_id: "093"
api_name: "Tạo/phát notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `202` |
| Response model | `CreateAdminNotificationEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `CreateAdminNotificationEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminNotificationResponse` | `required` |
| `meta` | `AdminNotificationCreateMeta` | `required` |
| `traceId` | `str` | `required` |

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

### `AdminNotificationCreateMeta`

| Field | Type | Default/requiredness |
|---|---|---|
| `operation_id` | `UUID` | `required` |
| `notification_ids` | `list[PositiveInt64]` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:257` | `'DESIGN_OPERATION_ACCEPTED'` | `first_notification.model_dump(exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_OPERATION_ACCEPTED` |
| `error_response` | `422`, `500`, `503` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
