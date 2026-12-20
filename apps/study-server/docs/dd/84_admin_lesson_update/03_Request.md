---
title: "Request"
order: 3
dd_id: "084"
api_name: "Cập nhật lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_lesson_endpoint` — `PUT /api/v1/admin/lessons/{lesson_id}`

```python
def update_admin_lesson_endpoint(request: Request, lesson_data: AdminLessonUpdateRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminLessonUpdateRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `title` | `str` | `Field(max_length=200)` |
| `content` | `str &#124; None` | `required` |
| `video_url` | `str &#124; None` | `required` |
| `order` | `Int32` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
