---
title: "Request"
order: 3
dd_id: "053"
api_name: "Xóa nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `delete_mentor_content` — `DELETE /api/v1/mentor/content/{content_id}`

```python
def delete_mentor_content(request: Request, content_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
