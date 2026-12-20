---
title: "Request"
order: 3
dd_id: "007"
api_name: "Tìm khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `search_courses` — `GET /api/v1/courses/search`

```python
def search_courses(request: Request, course_query: CourseSearchQuery = course_search_query_dependency, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CourseSearchQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `q` | `str &#124; None` | `None` |
| `category` | `int &#124; None` | `None` |
| `page` | `int` | `DEFAULT_PAGE` |
| `sort` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
