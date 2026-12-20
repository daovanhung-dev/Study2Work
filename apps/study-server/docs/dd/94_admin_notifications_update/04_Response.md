---
title: "Response"
order: 4
dd_id: "094"
api_name: "Admin cập nhật notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `UpdateAdminNotificationEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `UpdateAdminNotificationEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminNotificationResponse` | `required` |
| `meta` | `dict[str, Any]` | `required` |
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

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:232` | `'DESIGN_RESOURCE_UPDATED'` | `data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `422`, `status_code` | `DESIGN_VALIDATION_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
