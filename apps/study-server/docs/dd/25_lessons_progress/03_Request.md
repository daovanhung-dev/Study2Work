---
title: "Request"
order: 3
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `lesson_progress` — `PATCH /api/v1/lessons/{lesson_id}/progress`

```python
def lesson_progress(lesson_id: int, progress_data: LessonProgressUpdateRequest, request: Request, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `LessonProgressUpdateRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `percent` | `int` | `required` |
| `completed` | `bool` | `required` |
| `position` | `StrictInt &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
