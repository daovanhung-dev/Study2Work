---
title: "Error"
order: 6
dd_id: "020"
api_name: "Lấy danh sách khóa học đã đăng ký"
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

[`models.py`](../../../app/modules/student/api_20_users_me_courses/models.py), [`validate.py`](../../../app/modules/student/api_20_users_me_courses/validate.py), [`view.py`](../../../app/modules/student/api_20_users_me_courses/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
