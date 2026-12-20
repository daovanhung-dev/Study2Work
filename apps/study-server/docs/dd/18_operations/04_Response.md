---
title: "Response"
order: 4
dd_id: "018"
api_name: "Theo dõi tác vụ bất đồng bộ"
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
| `view.py:155` | `'DESIGN_OPERATION_RETRIEVED'` | `operation.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_OPERATION_RETRIEVED` |
| `error_response` | `404`, `500`, `503` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
