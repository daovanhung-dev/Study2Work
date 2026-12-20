---
title: "Response"
order: 4
dd_id: "091"
api_name: "Xem thống kê quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetAdminQuizStatisticsEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetAdminQuizStatisticsEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `QuizStatistics` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `QuizStatistics`

| Field | Type | Default/requiredness |
|---|---|---|
| `quiz_id` | `int` | `Field(json_schema_extra={'format': 'int64'})` |
| `attempt_count` | `int` | `Field(json_schema_extra={'format': 'int64'})` |
| `submitted_attempt_count` | `int` | `Field(json_schema_extra={'format': 'int64'})` |
| `graded_attempt_count` | `int` | `Field(json_schema_extra={'format': 'int64'})` |
| `average_score` | `str &#124; None` | `required` |
| `passed_attempt_count` | `int &#124; None` | `Field(json_schema_extra={'format': 'int64'})` |
| `pass_rate_percent` | `str &#124; None` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:198` | `'DESIGN_RESOURCE_RETRIEVED'` | `statistics.model_dump(mode='json')` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `404`, `500` | `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
