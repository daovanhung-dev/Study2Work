---
title: "Request"
order: 3
dd_id: "060"
api_name: "Gửi phản hồi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `post_mentor_support_reply` — `POST /api/v1/mentor/support/{request_id}/reply`

```python
def post_mentor_support_reply(request: Request, reply_request: ReplyToMentorSupportRequest, request_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `MentorSupportRequestsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `Int64 &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |

### `ReplyToMentorSupportRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `message` | `str` | `Field(strict=True)` |
| `attachment_refs` | `str` | `Field(strict=True)` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
