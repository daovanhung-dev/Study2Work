---
title: "Response"
order: 4
dd_id: "036"
api_name: "Xác nhận dữ liệu đã nộp"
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

### `Submission`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `assignment_id` | `int` | `required` |
| `user_id` | `int` | `required` |
| `content` | `str &#124; None` | `None` |
| `files` | `list[UploadFile]` | `required` |
| `status` | `str` | `required` |
| `submitted_at` | `datetime` | `required` |
| `score` | `Decimal &#124; None` | `None` |
| `feedback` | `str &#124; None` | `None` |

### `UploadFile`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `str` | `required` |
| `name` | `str` | `required` |
| `url` | `str` | `required` |
| `content_type` | `str` | `required` |
| `size_bytes` | `int` | `required` |
| `status` | `str` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:73` | `'DESIGN_RESOURCE_RETRIEVED'` | `submission.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
