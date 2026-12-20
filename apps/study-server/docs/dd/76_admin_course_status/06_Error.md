---
title: "Error"
order: 6
dd_id: "076"
api_name: "Thay đổi trạng thái khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

## Error ownership

[`models.py`](../../../app/modules/admin/api_76_admin_course_status/models.py), [`validate.py`](../../../app/modules/admin/api_76_admin_course_status/validate.py), [`view.py`](../../../app/modules/admin/api_76_admin_course_status/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
