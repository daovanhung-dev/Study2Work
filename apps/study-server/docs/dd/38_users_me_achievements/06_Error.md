---
title: "Error"
order: 6
dd_id: "038"
api_name: "Lấy achievement/badge nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500` | `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_38_users_me_achievements/models.py), [`validate.py`](../../../app/modules/student/api_38_users_me_achievements/validate.py), [`view.py`](../../../app/modules/student/api_38_users_me_achievements/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
