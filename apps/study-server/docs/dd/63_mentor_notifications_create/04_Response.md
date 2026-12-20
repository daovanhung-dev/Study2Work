---
title: "Response"
order: 4
dd_id: "063"
api_name: "Tạo và phát thông báo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `202` |
| Response model | `CreateNotificationEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `CreateNotificationEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `OperationResponse` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `OperationResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `UUID` | `required` |
| `kind` | `str` | `required` |
| `status` | `str` | `required` |
| `owner_id` | `PositiveInt64` | `required` |
| `submitted_at` | `datetime` | `required` |
| `updated_at` | `datetime` | `required` |
| `completed_at` | `datetime &#124; None` | `None` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:257` | `'DESIGN_OPERATION_ACCEPTED'` | `operation.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_OPERATION_ACCEPTED` |
| `error_response` | `422`, `status_code` | `DESIGN_VALIDATION_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
