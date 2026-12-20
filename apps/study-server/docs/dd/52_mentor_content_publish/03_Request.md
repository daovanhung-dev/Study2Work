---
title: "Request"
order: 3
dd_id: "052"
api_name: "Publish/unpublish nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `publish_mentor_content` — `PATCH /api/v1/mentor/content/{content_id}/publish`

```python
def publish_mentor_content(content_request: PublishContentRequest, request: Request, content_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `PublishContentRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `published` | `bool` | `Field(strict=True)` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
