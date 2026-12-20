---
title: "Request"
order: 3
dd_id: "057"
api_name: "Lưu feedback bài nộp Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `post_mentor_submission_feedback` — `POST /api/v1/mentor/submissions/{submission_id}/feedback`

```python
def post_mentor_submission_feedback(request: Request, submission_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), feedback_request: FeedbackSubmissionRequest = required_body, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `MentorSubmissionsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `Int64 &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |
| `page` | `int` | `1` |

### `FeedbackSubmissionRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `feedback_text` | `str` | `Field(strict=True)` |
| `attachments` | `str` | `Field(strict=True)` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
