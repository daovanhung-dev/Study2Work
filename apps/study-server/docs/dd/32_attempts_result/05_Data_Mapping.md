---
title: "Data Mapping"
order: 5
dd_id: "032"
api_name: "Lấy điểm/kết quả được phép xem"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ATTEMPT_RESULT_BY_ID` | `SELECT` | `quiz_questions`, `quiz_attempts`, `quizzes` |
| `query.py` | `ATTEMPT_ANSWERS_BY_ID` | `SELECT` | `quiz_attempts`, `quiz_questions`, `quiz_answers` |

## SQL source excerpts

### `ATTEMPT_RESULT_BY_ID` — SELECT

Source: `query.py`; identified tables: `quiz_questions`, `quiz_attempts`, `quizzes`.

```sql
SELECT
    a.id,
    a.quiz_id,
    a.status,
    a.started_at,
    a.submitted_at,
    a.score,
    q.passing_score,
    (
        SELECT COALESCE(SUM(question.score), 0)
        FROM quiz_questions AS question
        WHERE question.quiz_id = a.quiz_id
    ) AS possible_points
FROM quiz_attempts AS a
JOIN quizzes AS q ON q.id = a.quiz_id
WHERE a.id = :attempt_id
  AND a.user_id = :user_id
LIMIT 1
```

### `ATTEMPT_ANSWERS_BY_ID` — SELECT

Source: `query.py`; identified tables: `quiz_attempts`, `quiz_questions`, `quiz_answers`.

```sql
SELECT q.id AS question_id,
       COALESCE(array_agg(ans.choice_id ORDER BY ans.id) FILTER (WHERE ans.choice_id IS NOT
    NULL), ARRAY[]::BIGINT[]) AS choice_ids,
       CASE WHEN COUNT(ans.id) = 0 THEN NULL ELSE BOOL_AND(ans.is_correct) END AS correct,
       CASE WHEN COUNT(ans.id) = 0 THEN NULL ELSE SUM(ans.score_received) END AS score
FROM quiz_attempts AS a
JOIN quiz_questions AS q ON q.quiz_id = a.quiz_id
LEFT JOIN quiz_answers AS ans ON ans.attempt_id = a.id AND ans.question_id = q.id
WHERE a.id = :attempt_id AND a.user_id = :user_id
GROUP BY q.id, q.sort_order
ORDER BY q.sort_order ASC, q.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
