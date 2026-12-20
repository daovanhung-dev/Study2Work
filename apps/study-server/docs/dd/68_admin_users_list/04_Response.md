---
title: "Response"
order: 4
dd_id: "068"
api_name: "Lấy danh sách user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminUsersEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminUsersEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminUsersPage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminUsersPage`

| Field | Type | Default/requiredness |
|---|---|---|
| `items` | `list[UserProfile]` | `required` |
| `pagination` | `AdminUsersPagination` | `required` |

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

### `AdminUsersPagination`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 31 - 1, json_schema_extra={'format': 'int32'})]` | `required` |
| `size` | `Annotated[int, Field(strict=True, ge=1, le=2 ** 31 - 1)]` | `required` |
| `total` | `Annotated[int, Field(strict=True, ge=0, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'})]` | `required` |
| `total_pages` | `Annotated[int, Field(strict=True, ge=0, le=2 ** 31 - 1, json_schema_extra={'format': 'int32'})]` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:174` | `'DESIGN_RESOURCE_RETRIEVED'` | `page.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
