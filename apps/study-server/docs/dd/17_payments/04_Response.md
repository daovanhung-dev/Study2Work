---
title: "Response"
order: 4
dd_id: "017"
api_name: "Khởi tạo/xác nhận thanh toán"
status: "Published"
source_status: "NOT_FOUND"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `N/A` |
| Response model | `N/A` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

*Không có khai báo model có field trong `models.py` của module này.*

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| No direct success helper call | N/A | N/A |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | Không trích xuất literal trực tiếp |
| `error_response` | Không trích xuất literal trực tiếp | Không trích xuất literal trực tiếp |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
