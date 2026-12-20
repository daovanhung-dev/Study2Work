---
title: "Response"
order: 4
dd_id: "077"
api_name: "Xóa khóa học Admin theo policy AC-32"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `DeleteAdminCourseEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `DeleteAdminCourseEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `DeleteResult` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `DeleteResult`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `Field(strict=True, json_schema_extra={'format': 'int64'})` |
| `status` | `Literal['deleted']` | `required` |
| `deleted_at` | `datetime` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:180` | `'DESIGN_RESOURCE_DELETED'` | `response_data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_DELETED` |
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
