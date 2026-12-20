---
title: "Error"
order: 6
dd_id: "029"
api_name: "Tạo attempt"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `404`, `409`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_STATE_CONFLICT`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_29_quizzes_attempts/models.py), [`validate.py`](../../../app/modules/student/api_29_quizzes_attempts/validate.py), [`view.py`](../../../app/modules/student/api_29_quizzes_attempts/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
