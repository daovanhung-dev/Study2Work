---
title: "Request"
order: 3
dd_id: "040"
api_name: "Tạo topic/câu hỏi mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_student_discussion` — `POST /api/v1/discussions`

```python
def create_student_discussion(payload: CreateDiscussionRequest, request: Request, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateDiscussionRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `int` | `required` |
| `title` | `str` | `required` |
| `content` | `str` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
