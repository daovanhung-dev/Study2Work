---
title: "Request"
order: 3
dd_id: "095"
api_name: "Admin xóa hoặc hủy notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `delete_admin_notification_endpoint` — `DELETE /api/v1/admin/notifications/{notification_id}`

```python
def delete_admin_notification_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
