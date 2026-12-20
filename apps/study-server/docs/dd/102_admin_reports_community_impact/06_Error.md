---
title: "Error"
order: 6
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/models.py), [`validate.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/validate.py), [`view.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
