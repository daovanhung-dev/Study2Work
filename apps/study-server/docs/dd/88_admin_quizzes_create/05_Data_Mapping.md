---
title: "Data Mapping"
order: 5
dd_id: "088"
api_name: "Tạo quiz mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `SELECT_ADMIN_QUIZ_COURSE` | `SELECT` | `courses` |
| `query.py` | `INSERT_ADMIN_QUIZ` | `INSERT` | `quizzes` |
| `query.py` | `INSERT_ADMIN_QUIZ_QUESTION` | `INSERT` | `quiz_questions` |
| `query.py` | `INSERT_ADMIN_QUIZ_CHOICE` | `INSERT` | `quiz_choices` |

## SQL source excerpts

### `SELECT_ADMIN_QUIZ_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT c.id
FROM courses AS c
WHERE c.id = :course_id
```

### `INSERT_ADMIN_QUIZ` — INSERT

Source: `query.py`; identified tables: `quizzes`.

```sql
INSERT INTO quizzes (
    course_id,
    name,
    passing_score,
    time_limit_minutes,
    created_at,
    updated_at
)
VALUES (
    :course_id,
    :title,
    :passing_score,
    :duration_minutes,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING
    id,
    course_id,
    name AS title,
    time_limit_minutes AS duration_minutes,
    passing_score
```

### `INSERT_ADMIN_QUIZ_QUESTION` — INSERT

Source: `query.py`; identified tables: `quiz_questions`.

```sql
INSERT INTO quiz_questions (
    quiz_id,
    question_text,
    question_type,
    sort_order
)
VALUES (
    :quiz_id,
    :text,
    :question_type,
    :sort_order
)
RETURNING
    id,
    quiz_id,
    question_text AS text,
    question_type AS type,
    sort_order
```

### `INSERT_ADMIN_QUIZ_CHOICE` — INSERT

Source: `query.py`; identified tables: `quiz_choices`.

```sql
INSERT INTO quiz_choices (
    question_id,
    choice_text,
    is_correct,
    sort_order
)
VALUES (
    :question_id,
    :text,
    :is_correct,
    :sort_order
)
RETURNING
    id,
    question_id,
    choice_text AS text,
    is_correct,
    sort_order
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
