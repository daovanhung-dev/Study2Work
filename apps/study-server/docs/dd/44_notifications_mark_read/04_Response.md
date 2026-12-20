---
title: "Response"
order: 4
dd_id: "044"
api_name: "Đánh dấu một thông báo đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `dict[str, Any]` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

*Không có khai báo model có field trong `models.py` của module này.*

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:79` | `'DESIGN_RESOURCE_UPDATED'` | `page.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `422`, `404`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
