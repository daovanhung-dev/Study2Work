---
title: "Request"
order: 3
dd_id: "001"
api_name: "Tạo tài khoản mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `register` — `POST /api/v1/auth/register`

```python
def register(user_data: RegisterRequest, request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `RegisterRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `email` | `str` | `required` |
| `password` | `str` | `required` |
| `full_name` | `str` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
