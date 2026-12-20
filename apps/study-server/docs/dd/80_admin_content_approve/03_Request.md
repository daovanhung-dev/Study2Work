---
title: "Request"
order: 3
dd_id: "080"
api_name: "Phê duyệt nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `approve_admin_content_endpoint` — `PATCH /api/v1/admin/content/{content_id}/approve`

```python
def approve_admin_content_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
