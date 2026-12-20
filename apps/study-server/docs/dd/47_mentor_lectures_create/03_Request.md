---
title: "Request"
order: 3
dd_id: "047"
api_name: "Tạo lecture"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_mentor_lecture` — `POST /api/v1/mentor/courses/{course_id}/lectures`

```python
def create_mentor_lecture(lecture_request: CreateLectureRequest, request: Request, course_id: int = Path(..., json_schema_extra={'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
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
