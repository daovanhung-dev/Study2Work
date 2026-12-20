---
title: "Error"
order: 6
dd_id: "050"
api_name: "Tạo nội dung mới Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED` |

## Error ownership

[`models.py`](../../../app/modules/mentor/api_50_mentor_content_create/models.py), [`view.py`](../../../app/modules/mentor/api_50_mentor_content_create/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
