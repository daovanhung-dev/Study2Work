---
title: "Request"
order: 3
dd_id: "063"
api_name: "Tạo và phát thông báo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_mentor_notifications_endpoint` — `POST /api/v1/mentor/notifications`

```python
def create_mentor_notifications_endpoint(notification_request: CreateNotificationRequest, request: Request, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateNotificationRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `recipients` | `str` | `required` |
| `title` | `str` | `Field(max_length=200)` |
| `content` | `str` | `required` |
| `channels` | `str` | `required` |

### `NormalizedNotificationRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `recipient_ids` | `list[PositiveInt64]` | `required` |
| `channels` | `list[NotificationChannel]` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
