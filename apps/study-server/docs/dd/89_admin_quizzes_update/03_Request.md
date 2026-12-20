---
title: "Request"
order: 3
dd_id: "089"
api_name: "Cập nhật quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `update_admin_quiz_endpoint` — `PUT /api/v1/admin/quizzes/{quiz_id}`

```python
def update_admin_quiz_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateAdminQuizBody`

| Field | Type | Default/requiredness |
|---|---|---|
| `config` | `StrictStr` | `required` |
| `questions` | `StrictStr` | `required` |

### `CreateAdminQuizConfig`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `StrictInt` | `required` |
| `title` | `StrictStr` | `required` |
| `duration_minutes` | `StrictInt &#124; None` | `None` |
| `passing_score` | `StrictStr` | `required` |

### `CreateAdminQuizChoiceInput`

| Field | Type | Default/requiredness |
|---|---|---|
| `text` | `StrictStr` | `required` |
| `is_correct` | `StrictBool` | `False` |

### `CreateAdminQuizQuestionInput`

| Field | Type | Default/requiredness |
|---|---|---|
| `text` | `StrictStr` | `required` |
| `type` | `QuestionType` | `required` |
| `choices` | `list[CreateAdminQuizChoiceInput]` | `required` |

### `CreateAdminQuizInput`

| Field | Type | Default/requiredness |
|---|---|---|
| `config` | `CreateAdminQuizConfig` | `required` |
| `questions` | `list[CreateAdminQuizQuestionInput]` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
