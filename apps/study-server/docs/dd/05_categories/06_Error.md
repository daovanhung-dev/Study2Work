---
title: "Error"
order: 6
dd_id: "005"
api_name: "Nạp danh mục cho bộ lọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | `500` | `DESIGN_INTERNAL_ERROR` |

## Error ownership

[`models.py`](../../../app/modules/guest/api_05_categories/models.py), [`validate.py`](../../../app/modules/guest/api_05_categories/validate.py), [`view.py`](../../../app/modules/guest/api_05_categories/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
