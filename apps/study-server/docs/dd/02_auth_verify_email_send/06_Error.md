---
title: "Error"
order: 6
dd_id: "002"
api_name: "Gửi mã/link xác thực email"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/guest/api_02_auth_verify_email_send/models.py), [`validate.py`](../../../app/modules/guest/api_02_auth_verify_email_send/validate.py), [`view.py`](../../../app/modules/guest/api_02_auth_verify_email_send/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
