---
title: "Error"
order: 6
dd_id: "004"
api_name: "Lấy hồ sơ người dùng hiện tại"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `401`, `500`, `403` | `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

## Error ownership

[`models.py`](../../../app/modules/student/api_04_users_me/models.py), [`view.py`](../../../app/modules/student/api_04_users_me/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
