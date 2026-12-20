---
title: "Request"
order: 3
dd_id: "093"
api_name: "Tạo/phát notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_admin_notification_endpoint` — `POST /api/v1/admin/notifications`

```python
def create_admin_notification_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminNotificationsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `status` | `str &#124; None` | `None` |
| `channel` | `str &#124; None` | `None` |
| `q` | `str &#124; None` | `None` |
| `page` | `int` | `1` |

### `CreateAdminNotificationBody`

| Field | Type | Default/requiredness |
|---|---|---|
| `recipients` | `list[StrictInt] &#124; None` | `None` |
| `segment` | `Any` | `Field(default=None, description='AudienceSegment chưa được định nghĩa.')` |
| `title` | `StrictStr` | `required` |
| `content` | `StrictStr` | `required` |
| `channels` | `list[StrictStr]` | `required` |

### `NormalizedAdminNotificationRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `recipient_ids` | `list[PositiveInt64]` | `required` |
| `title` | `StrictStr` | `required` |
| `content` | `StrictStr` | `required` |
| `channels` | `list[NotificationChannel]` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
