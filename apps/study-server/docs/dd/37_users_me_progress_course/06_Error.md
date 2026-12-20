---
title: "Error"
order: 6
dd_id: "037"
api_name: "Lấy tiến độ chi tiết course"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_37_users_me_progress_course/models.py), [`validate.py`](../../../app/modules/student/api_37_users_me_progress_course/validate.py), [`view.py`](../../../app/modules/student/api_37_users_me_progress_course/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
