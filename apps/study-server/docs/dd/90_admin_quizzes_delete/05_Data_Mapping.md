---
title: "Data Mapping"
order: 5
dd_id: "090"
api_name: "Xóa quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_QUIZ_FOR_DELETE` | `SELECT` | `quizzes` |
| `query.py` | `LOCK_ADMIN_QUIZ_QUESTIONS_FOR_DELETE` | `SELECT` | `quiz_questions`, `OF` |
| `query.py` | `LOCK_ADMIN_QUIZ_CHOICES_FOR_DELETE` | `SELECT` | `quiz_choices`, `quiz_questions`, `OF` |
| `query.py` | `CHECK_ADMIN_QUIZ_DELETE_HISTORY` | `SELECT` | `quiz_attempts`, `quiz_answers`, `quiz_questions`, `quiz_choices` |
| `query.py` | `SOFT_DELETE_ADMIN_QUIZ` | `UPDATE` | `quizzes` |
| `query.py` | `DELETE_ADMIN_QUIZ_CHOICES` | `DELETE` | `quiz_choices` |
| `query.py` | `DELETE_ADMIN_QUIZ_QUESTIONS` | `DELETE` | `quiz_questions` |
| `query.py` | `DELETE_ADMIN_QUIZ` | `DELETE` | `quizzes` |

## SQL source excerpts

### `LOCK_ADMIN_QUIZ_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `quizzes`.

```sql
SELECT id, status, updated_at
FROM quizzes
WHERE id = :quiz_id
FOR UPDATE
```

### `LOCK_ADMIN_QUIZ_QUESTIONS_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `quiz_questions`, `OF`.

```sql
SELECT question.id
FROM quiz_questions AS question
WHERE question.quiz_id = :quiz_id
ORDER BY question.id ASC
FOR UPDATE OF question
```

### `LOCK_ADMIN_QUIZ_CHOICES_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `quiz_choices`, `quiz_questions`, `OF`.

```sql
SELECT choice.id
FROM quiz_choices AS choice
JOIN quiz_questions AS question ON question.id = choice.question_id
WHERE question.quiz_id = :quiz_id
ORDER BY choice.id ASC
FOR UPDATE OF choice
```

### `CHECK_ADMIN_QUIZ_DELETE_HISTORY` — SELECT

Source: `query.py`; identified tables: `quiz_attempts`, `quiz_answers`, `quiz_questions`, `quiz_choices`.

```sql
SELECT
    EXISTS (
        SELECT 1
        FROM quiz_attempts AS attempt
        WHERE attempt.quiz_id = :quiz_id
    ) AS has_attempts,
    EXISTS (
        SELECT 1
        FROM quiz_answers AS answer
        WHERE answer.question_id IN (
            SELECT question.id
            FROM quiz_questions AS question
            WHERE question.quiz_id = :quiz_id
        )
        OR answer.choice_id IN (
            SELECT choice.id
            FROM quiz_choices AS choice
            JOIN quiz_questions AS question ON question.id = choice.question_id
            WHERE question.quiz_id = :quiz_id
        )
    ) AS has_answers
```

### `SOFT_DELETE_ADMIN_QUIZ` — UPDATE

Source: `query.py`; identified tables: `quizzes`.

```sql
UPDATE quizzes
SET
    status = 'DELETED',
    updated_at = CURRENT_TIMESTAMP
WHERE id = :quiz_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    updated_at AS deleted_at
```

### `DELETE_ADMIN_QUIZ_CHOICES` — DELETE

Source: `query.py`; identified tables: `quiz_choices`.

```sql
DELETE FROM quiz_choices AS choice
USING quiz_questions AS question
WHERE choice.question_id = question.id
  AND question.quiz_id = :quiz_id
RETURNING choice.id
```

### `DELETE_ADMIN_QUIZ_QUESTIONS` — DELETE

Source: `query.py`; identified tables: `quiz_questions`.

```sql
DELETE FROM quiz_questions AS question
WHERE question.quiz_id = :quiz_id
RETURNING question.id
```

### `DELETE_ADMIN_QUIZ` — DELETE

Source: `query.py`; identified tables: `quizzes`.

```sql
DELETE FROM quizzes
WHERE id = :quiz_id
RETURNING id, CURRENT_TIMESTAMP AS deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
