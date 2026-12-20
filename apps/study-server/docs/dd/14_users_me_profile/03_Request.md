---
title: "Request"
order: 3
dd_id: "014"
api_name: "Cập nhật hồ sơ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_current_profile` — `PUT /api/v1/users/me/profile`

```python
def update_current_profile(user_data: ProfileUpdateRequest, request: Request, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `ProfileUpdateRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `full_name` | `str` | `required` |
| `phone` | `str &#124; None` | `required` |
| `avatar_url` | `str &#124; None` | `required` |
| `bio` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
