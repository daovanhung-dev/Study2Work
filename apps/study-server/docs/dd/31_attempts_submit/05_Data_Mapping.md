---
title: "Data Mapping"
order: 5
dd_id: "031"
api_name: "Khóa attempt và bắt đầu chấm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_SUBMIT_ATTEMPT` | `SELECT` | `quiz_attempts`, `quizzes`, `OF` |
| `query.py` | `LIST_QUIZ_QUESTIONS` | `SELECT` | `quiz_questions` |
| `query.py` | `LIST_QUESTION_CHOICES` | `SELECT` | `quiz_choices` |
| `query.py` | `LIST_ATTEMPT_ANSWERS` | `SELECT` | `quiz_answers` |
| `query.py` | `MARK_QUESTION_ANSWERS` | `UPDATE` | `quiz_answers` |
| `query.py` | `SET_QUESTION_SCORE` | `UPDATE` | `quiz_answers` |
| `query.py` | `FINALIZE_ATTEMPT` | `UPDATE` | `quiz_attempts` |
| `query.py` | `LIST_GRADED_ANSWERS` | `SELECT` | `quiz_questions`, `quiz_answers` |

## SQL source excerpts

### `LOCK_SUBMIT_ATTEMPT` — SELECT

Source: `query.py`; identified tables: `quiz_attempts`, `quizzes`, `OF`.

```sql
SELECT a.id, a.quiz_id, a.user_id, a.status, a.started_at, q.passing_score
FROM quiz_attempts a
JOIN quizzes q ON q.id = a.quiz_id
WHERE a.id = :attempt_id
FOR UPDATE OF a
```

### `LIST_QUIZ_QUESTIONS` — SELECT

Source: `query.py`; identified tables: `quiz_questions`.

```sql
SELECT id, question_type, score
FROM quiz_questions
WHERE quiz_id = :quiz_id
ORDER BY sort_order ASC, id ASC
```

### `LIST_QUESTION_CHOICES` — SELECT

Source: `query.py`; identified tables: `quiz_choices`.

```sql
SELECT id
FROM quiz_choices
WHERE question_id = :question_id AND is_correct IS TRUE
ORDER BY id ASC
```

### `LIST_ATTEMPT_ANSWERS` — SELECT

Source: `query.py`; identified tables: `quiz_answers`.

```sql
SELECT id, question_id, choice_id
FROM quiz_answers
WHERE attempt_id = :attempt_id
ORDER BY question_id ASC, id ASC
```

### `MARK_QUESTION_ANSWERS` — UPDATE

Source: `query.py`; identified tables: `quiz_answers`.

```sql
UPDATE quiz_answers
SET is_correct = :is_correct, score_received = 0
WHERE attempt_id = :attempt_id AND question_id = :question_id
```

### `SET_QUESTION_SCORE` — UPDATE

Source: `query.py`; identified tables: `quiz_answers`.

```sql
UPDATE quiz_answers
SET score_received = :score
WHERE id = (
    SELECT MIN(id) FROM quiz_answers
    WHERE attempt_id = :attempt_id AND question_id = :question_id
)
```

### `FINALIZE_ATTEMPT` — UPDATE

Source: `query.py`; identified tables: `quiz_attempts`.

```sql
UPDATE quiz_attempts
SET status = 'GRADED', submitted_at = :submitted_at, score = :score
WHERE id = :attempt_id AND user_id = :user_id AND status = 'IN_PROGRESS'
RETURNING id, quiz_id, status, started_at, submitted_at, score
```

### `LIST_GRADED_ANSWERS` — SELECT

Source: `query.py`; identified tables: `quiz_questions`, `quiz_answers`.

```sql
SELECT q.id AS question_id,
       COALESCE(array_agg(a.choice_id ORDER BY a.id) FILTER (WHERE a.choice_id IS NOT NULL),
    ARRAY[]::BIGINT[]) AS choice_ids,
       CASE WHEN COUNT(a.id) = 0 THEN NULL ELSE BOOL_AND(a.is_correct) END AS correct,
       CASE WHEN COUNT(a.id) = 0 THEN NULL ELSE SUM(a.score_received) END AS score
FROM quiz_questions q
LEFT JOIN quiz_answers a ON a.question_id = q.id AND a.attempt_id = :attempt_id
WHERE q.quiz_id = :quiz_id
GROUP BY q.id, q.sort_order
ORDER BY q.sort_order ASC, q.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_STATE_CONFLICT`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `404`, `403`, `409`, `500`.
