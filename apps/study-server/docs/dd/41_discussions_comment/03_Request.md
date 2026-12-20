---
title: "Request"
order: 3
dd_id: "041"
api_name: "Thêm bình luận/trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_student_discussion_comment` — `POST /api/v1/discussions/{discussion_id}/comments`

```python
def create_student_discussion_comment(payload: CreateDiscussionCommentRequest, request: Request, discussion_id: str = Path(include_in_schema=False), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateDiscussionCommentRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `content` | `str` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
