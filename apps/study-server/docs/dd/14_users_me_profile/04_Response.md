---
title: "Response"
order: 4
dd_id: "014"
api_name: "Cập nhật hồ sơ"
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

### `CurrentUserProfile`

| Field | Type | Default/requiredness |
|---|---|---|
| `bio` | `str &#124; None` | `None` |
| `permissions` | `list[str]` | `Field(default_factory=list)` |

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
| `view.py:88` | `'DESIGN_RESOURCE_UPDATED'` | `profile.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `422`, `401`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
