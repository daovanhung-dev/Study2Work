---
title: "Error"
order: 6
dd_id: "030"
api_name: "Autosave/lưu câu trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `404`, `403`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_30_attempts_answers/models.py), [`validate.py`](../../../app/modules/student/api_30_attempts_answers/validate.py), [`view.py`](../../../app/modules/student/api_30_attempts_answers/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
