---
title: "Request"
order: 3
dd_id: "068"
api_name: "Lấy danh sách user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_users_endpoint` — `GET /api/v1/admin/users`

```python
def get_admin_users_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminUsersQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `role` | `str &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |
| `keyword` | `str &#124; None` | `None` |
| `page` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 31 - 1)]` | `1` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
