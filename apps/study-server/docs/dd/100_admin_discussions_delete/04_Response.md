---
title: "Response"
order: 4
dd_id: "100"
api_name: "Xóa discussion theo policy"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `DeleteAdminDiscussionEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `DeleteAdminDiscussionEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminDeletedDiscussion` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminDeletedDiscussion`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `Field(strict=True, ge=1, le=2 ** 63 - 1, json_schema_extra={'format': 'int64'})` |
| `status` | `Literal['deleted']` | `required` |
| `deleted_at` | `datetime` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:128` | `'DESIGN_RESOURCE_DELETED'` | `AdminDeletedDiscussion(id=discussion_id, status='deleted', deleted_at=deleted_row['deleted_at']).model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_DELETED` |
| `error_response` | `422`, `500`, `404` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
