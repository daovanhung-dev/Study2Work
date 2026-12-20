---
title: "Request"
order: 3
dd_id: "051"
api_name: "Cập nhật nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_mentor_content` — `PUT /api/v1/mentor/content/{content_id}`

```python
def update_mentor_content(content_request: UpdateContentRequest, request: Request, content_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `UpdateContentRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `content_type` | `str` | `Field(strict=True)` |
| `title` | `str` | `Field(strict=True)` |
| `payload` | `dict[str, Any]` | `Field(strict=True)` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
