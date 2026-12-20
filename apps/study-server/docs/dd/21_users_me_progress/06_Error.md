---
title: "Error"
order: 6
dd_id: "021"
api_name: "Lấy tiến độ tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `401`, `500`, `422` | `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR`, `DESIGN_VALIDATION_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_21_users_me_progress/models.py), [`validate.py`](../../../app/modules/student/api_21_users_me_progress/validate.py), [`view.py`](../../../app/modules/student/api_21_users_me_progress/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
