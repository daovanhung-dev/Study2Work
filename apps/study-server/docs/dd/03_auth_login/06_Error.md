---
title: "Error"
order: 6
dd_id: "003"
api_name: "Xác thực thông tin đăng nhập"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500`, `401`, `403` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_ACCESS_DENIED` |

## Error ownership

[`models.py`](../../../app/modules/guest/api_03_auth_login/models.py), [`validate.py`](../../../app/modules/guest/api_03_auth_login/validate.py), [`view.py`](../../../app/modules/guest/api_03_auth_login/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
