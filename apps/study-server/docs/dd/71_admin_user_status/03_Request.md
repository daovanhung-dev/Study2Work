---
title: "Request"
order: 3
dd_id: "071"
api_name: "Khóa/mở khóa user Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_user_status_endpoint` — `PATCH /api/v1/admin/users/{user_id}/status`

```python
def update_admin_user_status_endpoint(request: Request, user_data: AdminUserStatusRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminUserStatusRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `status` | `Literal['ACTIVE', 'SUSPENDED']` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
