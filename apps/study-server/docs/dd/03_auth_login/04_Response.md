---
title: "Response"
order: 4
dd_id: "003"
api_name: "Xác thực thông tin đăng nhập"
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
| `view.py:88` | `'DESIGN_RESOURCE_RETRIEVED'` | `auth_utils.build_auth_payload(user=user, tokens=tokens)` |
| `view.py:175` | `'DESIGN_RESOURCE_RETRIEVED'` | `auth_utils.build_auth_payload(user=session, tokens=tokens)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500`, `401`, `403` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_ACCESS_DENIED` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
