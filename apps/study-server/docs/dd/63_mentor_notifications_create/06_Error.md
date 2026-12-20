---
title: "Error"
order: 6
dd_id: "063"
api_name: "Tạo và phát thông báo"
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

[`models.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/models.py), [`validate.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/validate.py), [`view.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
