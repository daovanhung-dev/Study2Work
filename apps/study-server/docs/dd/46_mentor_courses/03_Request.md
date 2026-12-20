---
title: "Request"
order: 3
dd_id: "046"
api_name: "Lấy course Mentor được quản lý"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `mentor_courses` — `GET /api/v1/mentor/courses`

```python
def mentor_courses(request: Request, authorization: str | None = Header(default=None, alias='Authorization'), status_filter: str | None = Query(default=None, alias='status', json_schema_extra={'enum': ['DRAFT', 'PENDING_REVIEW', 'REJECTED', 'PUBLISHED']}), page: int = Query(default=DEFAULT_PAGE, json_schema_extra={'minimum': 1}), size: int = Query(default=DEFAULT_SIZE, json_schema_extra={'minimum': 1, 'maximum': 100}), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `MentorCourseQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `status` | `str &#124; None` | `None` |
| `page` | `int` | `DEFAULT_PAGE` |
| `size` | `int` | `DEFAULT_SIZE` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
