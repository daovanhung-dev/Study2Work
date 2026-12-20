---
title: "Request"
order: 3
dd_id: "002"
api_name: "Gửi mã/link xác thực email"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `send_verification_email` — `POST /api/v1/auth/verify-email/send`

```python
def send_verification_email(user_data: VerifyEmailSendRequest, request: Request, provider: VerificationEmailProvider = verification_provider_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `VerifyEmailSendRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `user_id` | `int` | `required` |
| `email` | `str` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
