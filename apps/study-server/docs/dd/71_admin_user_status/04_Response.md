---
title: "Response"
order: 4
dd_id: "071"
api_name: "Khóa/mở khóa user Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `UpdateAdminUserStatusEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `UpdateAdminUserStatusEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `UserProfile` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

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
| `view.py:200` | `'DESIGN_RESOURCE_UPDATED'` | `profile.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
