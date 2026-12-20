---
title: "Response"
order: 4
dd_id: "103"
api_name: "Xuất báo cáo tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `202` |
| Response model | `CommunityExportOperationEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `CommunityExportOperationEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `Operation` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `Operation`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `UUID` | `required` |
| `kind` | `str` | `required` |
| `status` | `str` | `required` |
| `owner_id` | `int` | `required` |
| `submitted_at` | `datetime` | `required` |
| `updated_at` | `datetime` | `required` |
| `completed_at` | `datetime &#124; None` | `None` |
| `result` | `dict[str, object] &#124; None` | `None` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:83` | `'DESIGN_OPERATION_ACCEPTED'` | `operation.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_OPERATION_ACCEPTED` |
| `error_response` | `422`, `503`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
