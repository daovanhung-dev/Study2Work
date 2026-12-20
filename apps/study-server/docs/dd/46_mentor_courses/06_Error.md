---
title: "Error"
order: 6
dd_id: "046"
api_name: "Lấy course Mentor được quản lý"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422` | `DESIGN_VALIDATION_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/mentor/api_46_mentor_courses/models.py), [`validate.py`](../../../app/modules/mentor/api_46_mentor_courses/validate.py), [`view.py`](../../../app/modules/mentor/api_46_mentor_courses/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
