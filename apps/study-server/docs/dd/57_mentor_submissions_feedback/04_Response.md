---
title: "Response"
order: 4
dd_id: "057"
api_name: "Lưu feedback bài nộp Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `FeedbackMentorSubmissionEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `FeedbackMentorSubmissionEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `SubmissionResponse` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `SubmissionResponse`

| Field | Type | Default/requiredness |
|---|---|---|
| `id` | `Int64` | `required` |
| `assignment_id` | `Int64` | `required` |
| `user_id` | `Int64` | `required` |
| `content` | `str &#124; None` | `None` |
| `files` | `list[UploadAssetResponse]` | `required` |
| `status` | `str` | `required` |
| `submitted_at` | `datetime` | `required` |
| `score` | `str &#124; None` | `None` |
| `feedback` | `str &#124; None` | `None` |

### `UploadAssetResponse`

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
| `view.py:307` | `'DESIGN_RESOURCE_UPDATED'` | `submission.model_dump(mode='json', exclude_none=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_UPDATED` |
| `error_response` | `500`, `404`, `403`, `422` | `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_VALIDATION_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
