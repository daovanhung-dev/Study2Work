---
title: "Response"
order: 4
dd_id: "010"
api_name: "Lấy đánh giá khóa học"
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
| `view.py:234` | `'DESIGN_RESOURCE_RETRIEVED'` | `{'items': items, 'pagination': {'page': effective_page, 'size': REVIEW_PAGE_SIZE, 'total': total, 'total_pages': total_pages}}` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
