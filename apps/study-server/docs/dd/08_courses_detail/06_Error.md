---
title: "Error"
order: 6
dd_id: "008"
api_name: "Lấy thông tin khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `404` | `DESIGN_RESOURCE_NOT_FOUND` |

## Error ownership

[`models.py`](../../../app/modules/guest/api_08_courses_detail/models.py), [`validate.py`](../../../app/modules/guest/api_08_courses_detail/validate.py), [`view.py`](../../../app/modules/guest/api_08_courses_detail/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
