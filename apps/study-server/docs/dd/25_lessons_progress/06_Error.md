---
title: "Error"
order: 6
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `404`, `422`, `403`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_VALIDATION_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_25_lessons_progress/models.py), [`validate.py`](../../../app/modules/student/api_25_lessons_progress/validate.py), [`view.py`](../../../app/modules/student/api_25_lessons_progress/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
