---
title: "Response"
order: 4
dd_id: "074"
api_name: "Lấy chi tiết course quản trị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminCourseDetailEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminCourseDetailEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminCoursePage` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:142` | `'DESIGN_RESOURCE_RETRIEVED'` | `page.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `500`, `404` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
