---
title: "Response"
order: 4
dd_id: "041"
api_name: "Thêm bình luận/trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `201` |
| Response model | `dict[str, Any]` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

*Không có khai báo model có field trong `models.py` của module này.*

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:115` | `'DESIGN_RESOURCE_CREATED'` | `page.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_CREATED` |
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
