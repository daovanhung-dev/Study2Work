---
title: "Error"
order: 6
dd_id: "013"
api_name: "Upload avatar nếu có"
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

[`models.py`](../../../app/modules/student/api_13_users_me_avatar/models.py), [`validate.py`](../../../app/modules/student/api_13_users_me_avatar/validate.py), [`view.py`](../../../app/modules/student/api_13_users_me_avatar/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
