---
title: "Error"
order: 6
dd_id: "017"
api_name: "Khởi tạo/xác nhận thanh toán"
status: "Published"
source_status: "NOT_FOUND"
format: markdown
---

# Error

## Error branches declared in source

| Error helper | HTTP status literals | Business code literals |
|---|---|---|
| `error_response` | Không trích xuất literal trực tiếp | Không trích xuất literal trực tiếp |

## Error ownership

Không có module source để xác định error branch.

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.
