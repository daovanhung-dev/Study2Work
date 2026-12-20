---
title: "Request"
order: 3
dd_id: "061"
api_name: "Đóng yêu cầu hỗ trợ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `patch_mentor_support_resolve` — `PATCH /api/v1/mentor/support/{request_id}/resolve`

```python
def patch_mentor_support_resolve(request: Request, request_id: str = Path(..., json_schema_extra={'type': 'integer', 'format': 'int64'}), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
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
