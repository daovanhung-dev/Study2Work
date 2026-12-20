---
title: "Response"
order: 4
dd_id: "021"
api_name: "Lấy tiến độ tổng hợp"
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

### `UserProfile`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `full_name` | `str` | `required` |
| `email` | `str` | `required` |
| `role` | `str` | `required` |
| `avatar_url` | `str &#124; None` | `None` |
| `phone` | `str &#124; None` | `None` |
| `status` | `str` | `required` |
| `created_at` | `datetime` | `required` |
| `updated_at` | `datetime` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:121` | `'DESIGN_RESOURCE_RETRIEVED'` | `profile.model_dump(mode='json')` |
| `view.py:94` | `'DESIGN_RESOURCE_RETRIEVED'` | `{'courses': items}` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `401`, `500`, `422` | `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR`, `DESIGN_VALIDATION_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
