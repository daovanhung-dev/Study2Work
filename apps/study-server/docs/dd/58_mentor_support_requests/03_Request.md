---
title: "Request"
order: 3
dd_id: "058"
api_name: "Lấy support requests"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_mentor_support_requests_list` — `GET /api/v1/mentor/support/requests`

```python
def get_mentor_support_requests_list(request: Request, course_id: int | None = Query(default=None, ge=1, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'}), status_filter: str | None = Query(default=None, alias='status'), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `MentorSupportRequestsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `Int64 &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
