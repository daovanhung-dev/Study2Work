---
title: "Request"
order: 3
dd_id: "075"
api_name: "Cập nhật metadata khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_course_endpoint` — `PUT /api/v1/admin/courses/{course_id}`

```python
def update_admin_course_endpoint(request: Request, course_data: AdminCourseUpdateRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminCourseUpdateRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `title` | `str` | `required` |
| `description` | `str &#124; None` | `required` |
| `thumbnail_url` | `str &#124; None` | `required` |
| `category_id` | `int &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
