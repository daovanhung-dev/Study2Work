---
title: "Request"
order: 3
dd_id: "082"
api_name: "Lấy danh sách lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_lessons_endpoint` — `GET /api/v1/admin/lessons`

```python
def get_admin_lessons_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminLessonsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `int &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
