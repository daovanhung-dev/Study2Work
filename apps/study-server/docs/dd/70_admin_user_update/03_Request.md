---
title: "Request"
order: 3
dd_id: "070"
api_name: "Cập nhật thông tin/role Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_user_endpoint` — `PUT /api/v1/admin/users/{user_id}`

```python
def update_admin_user_endpoint(request: Request, user_data: AdminUserUpdateRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminUserUpdateRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `full_name` | `str` | `required` |
| `phone` | `str &#124; None` | `required` |
| `avatar_url` | `str &#124; None` | `required` |
| `role` | `Literal['STUDENT', 'MENTOR', 'ADMIN']` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
