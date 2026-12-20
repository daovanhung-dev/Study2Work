---
title: "Error"
order: 6
dd_id: "093"
api_name: "Tạo/phát notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500`, `503` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

## Error ownership

[`models.py`](../../../app/modules/admin/api_93_admin_notifications_create/models.py), [`validate.py`](../../../app/modules/admin/api_93_admin_notifications_create/validate.py), [`view.py`](../../../app/modules/admin/api_93_admin_notifications_create/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
