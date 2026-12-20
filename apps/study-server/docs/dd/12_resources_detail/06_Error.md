---
title: "Error"
order: 6
dd_id: "012"
api_name: "Lấy metadata / signed URL"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `404`, `500`, `403`, `503` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

## Error ownership

[`models.py`](../../../app/modules/guest/api_12_resources_detail/models.py), [`validate.py`](../../../app/modules/guest/api_12_resources_detail/validate.py), [`view.py`](../../../app/modules/guest/api_12_resources_detail/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
