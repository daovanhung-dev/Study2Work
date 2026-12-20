---
title: "Data Mapping"
order: 5
dd_id: "091"
api_name: "Xem thống kê quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `GET_ADMIN_QUIZ_STATISTICS` | `SELECT` | `quizzes`, `quiz_attempts` |

## SQL source excerpts

### `GET_ADMIN_QUIZ_STATISTICS` — SELECT

Source: `query.py`; identified tables: `quizzes`, `quiz_attempts`.

```sql
SELECT
    quiz.id AS quiz_id,
    quiz.passing_score,
    COUNT(attempt.id)::bigint AS attempt_count,
    COUNT(attempt.submitted_at)::bigint AS submitted_attempt_count,
    COUNT(attempt.score)::bigint AS graded_attempt_count,
    AVG(attempt.score) AS average_score,
    CASE
        WHEN quiz.passing_score IS NULL THEN NULL
        ELSE COUNT(attempt.id) FILTER (
            WHERE attempt.score IS NOT NULL
              AND attempt.score >= quiz.passing_score
        )::bigint
    END AS passed_attempt_count,
    CASE
        WHEN quiz.passing_score IS NULL OR COUNT(attempt.score) = 0 THEN NULL
        ELSE 100.0 * COUNT(attempt.id) FILTER (
            WHERE attempt.score IS NOT NULL
              AND attempt.score >= quiz.passing_score
        ) / NULLIF(COUNT(attempt.score), 0)
    END AS pass_rate_percent
FROM quizzes AS quiz
LEFT JOIN quiz_attempts AS attempt ON attempt.quiz_id = quiz.id
WHERE quiz.id = :quiz_id
GROUP BY quiz.id, quiz.passing_score
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
