---
title: "Request"
order: 3
dd_id: "048"
api_name: "Tải lại lecture vừa tạo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_mentor_lecture` — `GET /api/v1/mentor/lectures/{lecture_id}`

```python
def get_mentor_lecture(request: Request, lecture_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateLectureRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `title` | `str` | `Field(strict=True, max_length=200)` |
| `content` | `str` | `Field(strict=True)` |
| `asset_refs` | `str` | `Field(strict=True)` |
| `order` | `Int32` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
