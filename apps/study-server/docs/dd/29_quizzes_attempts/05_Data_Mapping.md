---
title: "Data Mapping"
order: 5
dd_id: "029"
api_name: "Tạo attempt"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_QUIZ_BY_ID` | `SELECT` | `quizzes`, `enrollments`, `OF` |
| `query.py` | `FIND_ACTIVE_ATTEMPT` | `SELECT` | `quiz_attempts` |
| `query.py` | `INSERT_QUIZ_ATTEMPT` | `INSERT` | `quizzes`, `enrollments`, `quiz_attempts` |

## SQL source excerpts

### `FIND_QUIZ_BY_ID` — SELECT

Source: `query.py`; identified tables: `quizzes`, `enrollments`, `OF`.

```sql
SELECT
    q.id,
    q.course_id,
    q.status
FROM quizzes AS q
WHERE q.id = :quiz_id
  AND q.status = 'PUBLISHED'
  AND EXISTS (
      SELECT 1
      FROM enrollments AS e
      WHERE e.course_id = q.course_id
        AND e.user_id = :user_id
        AND e.status = 'ACTIVE'
  )
LIMIT 1
FOR UPDATE OF q
```

### `FIND_ACTIVE_ATTEMPT` — SELECT

Source: `query.py`; identified tables: `quiz_attempts`.

```sql
SELECT
    qa.id,
    qa.quiz_id,
    qa.user_id,
    qa.status,
    qa.started_at
FROM quiz_attempts AS qa
WHERE qa.quiz_id = :quiz_id
  AND qa.user_id = :user_id
  AND qa.status = 'IN_PROGRESS'
LIMIT 1
```

### `INSERT_QUIZ_ATTEMPT` — INSERT

Source: `query.py`; identified tables: `quizzes`, `enrollments`, `quiz_attempts`.

```sql
INSERT INTO quiz_attempts (
    quiz_id,
    user_id,
    started_at,
    status
)
SELECT
    :quiz_id,
    :user_id,
    :started_at,
    'IN_PROGRESS'
FROM quizzes AS q
WHERE q.id = :quiz_id
  AND q.status = 'PUBLISHED'
  AND EXISTS (
      SELECT 1
      FROM enrollments AS e
      WHERE e.course_id = q.course_id
        AND e.user_id = :user_id
        AND e.status = 'ACTIVE'
  )
RETURNING id, quiz_id, status, started_at, submitted_at, score
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_STATE_CONFLICT`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `404`, `409`, `500`.
