---
title: "Error"
order: 6
dd_id: "083"
api_name: "Lấy lesson detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500`, `404` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

## Error ownership

[`models.py`](../../../app/modules/admin/api_83_admin_lesson_detail/models.py), [`validate.py`](../../../app/modules/admin/api_83_admin_lesson_detail/validate.py), [`view.py`](../../../app/modules/admin/api_83_admin_lesson_detail/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
