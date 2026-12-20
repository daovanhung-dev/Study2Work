---
title: "Error"
order: 6
dd_id: "095"
api_name: "Admin xóa hoặc hủy notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `status_code` | `DESIGN_VALIDATION_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/admin/api_95_admin_notifications_delete/models.py), [`validate.py`](../../../app/modules/admin/api_95_admin_notifications_delete/validate.py), [`view.py`](../../../app/modules/admin/api_95_admin_notifications_delete/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
