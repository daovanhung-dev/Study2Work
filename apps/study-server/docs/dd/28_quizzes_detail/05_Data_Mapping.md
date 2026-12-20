---
title: "Data Mapping"
order: 5
dd_id: "028"
api_name: "Lấy metadata/câu hỏi được phép hiển thị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_QUIZ_BY_ID` | `SELECT` | `quizzes`, `enrollments` |
| `query.py` | `FIND_QUIZ_QUESTIONS` | `SELECT` | `quiz_questions` |
| `query.py` | `FIND_QUIZ_CHOICES` | `SELECT` | `quiz_choices`, `quiz_questions` |

## SQL source excerpts

### `FIND_QUIZ_BY_ID` — SELECT

Source: `query.py`; identified tables: `quizzes`, `enrollments`.

```sql
SELECT
    q.id,
    q.course_id,
    q.name AS title,
    q.time_limit_minutes AS duration_minutes,
    q.passing_score,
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
```

### `FIND_QUIZ_QUESTIONS` — SELECT

Source: `query.py`; identified tables: `quiz_questions`.

```sql
SELECT
    qq.id,
    qq.quiz_id,
    qq.question_text AS text,
    qq.question_type AS type,
    qq.sort_order
FROM quiz_questions AS qq
WHERE qq.quiz_id = :quiz_id
ORDER BY qq.sort_order ASC, qq.id ASC
```

### `FIND_QUIZ_CHOICES` — SELECT

Source: `query.py`; identified tables: `quiz_choices`, `quiz_questions`.

```sql
SELECT
    qc.id,
    qc.question_id,
    qc.choice_text
FROM quiz_choices AS qc
JOIN quiz_questions AS qq ON qq.id = qc.question_id
WHERE qq.quiz_id = :quiz_id
ORDER BY qc.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
