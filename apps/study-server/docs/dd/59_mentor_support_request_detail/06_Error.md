---
title: "Error"
order: 6
dd_id: "059"
api_name: "Lấy nội dung request/thread"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500`, `404`, `403` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED` |

## Error ownership

[`models.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/models.py), [`validate.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
