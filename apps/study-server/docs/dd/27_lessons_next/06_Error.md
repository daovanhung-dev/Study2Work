---
title: "Error"
order: 6
dd_id: "027"
api_name: "Tìm bài tiếp theo theo curriculum"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/student/api_27_lessons_next/models.py), [`validate.py`](../../../app/modules/student/api_27_lessons_next/validate.py), [`view.py`](../../../app/modules/student/api_27_lessons_next/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
