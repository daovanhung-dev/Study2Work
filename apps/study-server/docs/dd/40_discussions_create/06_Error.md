---
title: "Error"
order: 6
dd_id: "040"
api_name: "Tạo topic/câu hỏi mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500`, `403` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

## Error ownership

[`models.py`](../../../app/modules/student/api_40_discussions_create/models.py), [`validate.py`](../../../app/modules/student/api_40_discussions_create/validate.py), [`view.py`](../../../app/modules/student/api_40_discussions_create/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
