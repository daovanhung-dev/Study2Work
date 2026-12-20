---
title: "Request"
order: 3
dd_id: "055"
api_name: "Lấy bài làm và rubric Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_mentor_submission_detail` — `GET /api/v1/mentor/submissions/{submission_id}`

```python
def get_mentor_submission_detail(request: Request, submission_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `MentorSubmissionsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `Int64 &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |
| `page` | `int` | `1` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
