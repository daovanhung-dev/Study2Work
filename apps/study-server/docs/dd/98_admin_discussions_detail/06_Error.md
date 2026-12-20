---
title: "Error"
order: 6
dd_id: "098"
api_name: "Lấy đầy đủ thread + report detail"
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

[`models.py`](../../../app/modules/admin/api_98_admin_discussions_detail/models.py), [`validate.py`](../../../app/modules/admin/api_98_admin_discussions_detail/validate.py), [`view.py`](../../../app/modules/admin/api_98_admin_discussions_detail/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
