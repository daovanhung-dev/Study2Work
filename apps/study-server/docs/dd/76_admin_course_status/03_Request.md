---
title: "Request"
order: 3
dd_id: "076"
api_name: "Thay đổi trạng thái khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_course_status_endpoint` — `PATCH /api/v1/admin/courses/{course_id}/status`

```python
def update_admin_course_status_endpoint(request: Request, course_data: AdminCourseStatusRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminCourseStatusRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `status` | `Literal['DRAFT', 'PUBLISHED', 'SUSPENDED']` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
