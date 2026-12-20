---
title: "Request"
order: 3
dd_id: "013"
api_name: "Upload avatar nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `upload_current_user_avatar` — `POST /api/v1/users/me/avatar`

```python
def upload_current_user_avatar(user_data: AvatarUploadRequest, request: Request, authorization: str | None = Header(default=None, alias='Authorization'), provider: AvatarStorageProvider = avatar_storage_provider_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AvatarUploadRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `image` | `StrictStr` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
