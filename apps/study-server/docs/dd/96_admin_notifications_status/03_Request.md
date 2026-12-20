---
title: "Request"
order: 3
dd_id: "096"
api_name: "Xem trạng thái delivery notification Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_notification_status_endpoint` — `GET /api/v1/admin/notifications/{notification_id}/status`

```python
def get_admin_notification_status_endpoint(request: Request, db: Session = db_dependency)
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

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
