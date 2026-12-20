---
title: "Error"
order: 6
dd_id: "057"
api_name: "Lưu feedback bài nộp Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500`, `404`, `403`, `422` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_VALIDATION_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/models.py), [`validate.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/validate.py), [`view.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
