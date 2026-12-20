---
title: "Request"
order: 3
dd_id: "043"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `student_notifications` — `GET /api/v1/users/me/notifications`

```python
def student_notifications(request: Request, unread_only: bool = Query(default=False), page: str | None = Query(default=None), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
