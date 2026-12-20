---
title: "Data Mapping"
order: 5
dd_id: "030"
api_name: "Autosave/lưu câu trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ATTEMPT_BY_ID` | `SELECT` | `quiz_attempts` |
| `query.py` | `FIND_QUESTION_BY_ID` | `SELECT` | `quiz_questions` |
| `query.py` | `DELETE_QUESTION_ANSWERS` | `DELETE` | `quiz_answers` |
| `query.py` | `INSERT_ANSWER` | `INSERT` | `quiz_answers` |
| `query.py` | `FIND_ATTEMPT_ANSWERS` | `SELECT` | `quiz_answers` |
| `query.py` | `FIND_CHOICES_BY_IDS` | `SELECT` | `quiz_choices` |

## SQL source excerpts

### `FIND_ATTEMPT_BY_ID` — SELECT

Source: `query.py`; identified tables: `quiz_attempts`.

```sql
SELECT
    qa.id,
    qa.quiz_id,
    qa.user_id,
    qa.status,
    qa.started_at,
    qa.submitted_at,
    qa.score
FROM quiz_attempts AS qa
WHERE qa.id = :attempt_id
LIMIT 1
FOR UPDATE
```

### `FIND_QUESTION_BY_ID` — SELECT

Source: `query.py`; identified tables: `quiz_questions`.

```sql
SELECT
    qq.id,
    qq.quiz_id,
    qq.question_type
FROM quiz_questions AS qq
WHERE qq.id = :question_id
LIMIT 1
```

### `DELETE_QUESTION_ANSWERS` — DELETE

Source: `query.py`; identified tables: `quiz_answers`.

```sql
DELETE FROM quiz_answers
WHERE attempt_id = :attempt_id AND question_id = :question_id
```

### `INSERT_ANSWER` — INSERT

Source: `query.py`; identified tables: `quiz_answers`.

```sql
INSERT INTO quiz_answers (
    attempt_id,
    question_id,
    choice_id,
    is_correct,
    score_received
)
VALUES (
    :attempt_id,
    :question_id,
    :choice_id,
    FALSE,
    0
)
```

### `FIND_ATTEMPT_ANSWERS` — SELECT

Source: `query.py`; identified tables: `quiz_answers`.

```sql
SELECT
    question_id,
    choice_id
FROM quiz_answers
WHERE attempt_id = :attempt_id
ORDER BY question_id ASC, id ASC
```

### `FIND_CHOICES_BY_IDS` — SELECT

Source: `query.py`; identified tables: `quiz_choices`.

```sql
SELECT id
FROM quiz_choices
WHERE question_id = :question_id AND id = ANY(:choice_ids)
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `404`, `403`, `500`.
