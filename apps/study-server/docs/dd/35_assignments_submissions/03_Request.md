---
title: "Request"
order: 3
dd_id: "035"
api_name: "Tạo/nộp submission"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `assignment_submission` — `POST /api/v1/assignments/{assignment_id}/submissions`

```python
def assignment_submission(payload: CreateSubmissionRequest, request: Request, assignment_id: str = Path(include_in_schema=False), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateSubmissionRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `content` | `str &#124; None` | `None` |
| `upload_id` | `StrictInt &#124; StrictStr &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
