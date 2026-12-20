---
title: "Response"
order: 4
dd_id: "088"
api_name: "Tạo quiz mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `201` |
| Response model | `CreateAdminQuizEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `CreateAdminQuizEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `CreateAdminQuizData` | `required` |
| `meta` | `dict[str, object]` | `required` |
| `traceId` | `str` | `required` |

### `CreateAdminQuizData`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `course_id` | `int` | `required` |
| `title` | `str` | `required` |
| `duration_minutes` | `int &#124; None` | `None` |
| `passing_score` | `str` | `required` |
| `questions` | `list[AdminQuizQuestionResponse]` | `required` |

### `AdminQuizQuestionResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `text` | `str` | `required` |
| `type` | `QuestionType` | `required` |
| `choices` | `list[AdminQuizChoiceResponse]` | `required` |

### `AdminQuizChoiceResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `int` | `required` |
| `text` | `str` | `required` |
| `is_correct` | `bool` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:361` | `'DESIGN_RESOURCE_CREATED'` | `response_data` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_CREATED` |
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
