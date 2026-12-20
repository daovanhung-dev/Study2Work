---
title: "Request"
order: 3
dd_id: "021"
api_name: "Lấy tiến độ tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `user_progress` — `GET /api/v1/users/me/progress`

```python
def user_progress(request: Request, course_id: str | None = Query(default=None), aggregate: str | None = Query(default=None), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `ProgressQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `str &#124; None` | `None` |
| `aggregate` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
