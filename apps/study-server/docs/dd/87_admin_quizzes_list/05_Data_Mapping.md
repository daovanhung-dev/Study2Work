---
title: "Data Mapping"
order: 5
dd_id: "087"
api_name: "Lấy danh sách quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_QUIZZES` | `SELECT` | `quizzes` |
| `query.py` | `LIST_ADMIN_QUIZZES` | `SELECT` | `quizzes` |

## SQL source excerpts

### `COUNT_ADMIN_QUIZZES` — SELECT

Source: `query.py`; identified tables: `quizzes`.

```sql
SELECT COUNT(*) AS total
FROM quizzes AS q
WHERE q.status IS DISTINCT FROM 'DELETED'
  AND (CAST(:course_id AS BIGINT) IS NULL OR q.course_id = CAST(:course_id AS BIGINT))
  AND (CAST(:status AS VARCHAR) IS NULL OR q.status = CAST(:status AS VARCHAR))
  AND (
      CAST(:q_pattern AS VARCHAR) IS NULL
      OR q.name ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
  )
```

### `LIST_ADMIN_QUIZZES` — SELECT

Source: `query.py`; identified tables: `quizzes`.

```sql
SELECT
    q.id,
    q.course_id,
    q.name AS title,
    q.time_limit_minutes AS duration_minutes,
    q.passing_score
FROM quizzes AS q
WHERE q.status IS DISTINCT FROM 'DELETED'
  AND (CAST(:course_id AS BIGINT) IS NULL OR q.course_id = CAST(:course_id AS BIGINT))
  AND (CAST(:status AS VARCHAR) IS NULL OR q.status = CAST(:status AS VARCHAR))
  AND (
      CAST(:q_pattern AS VARCHAR) IS NULL
      OR q.name ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
  )
ORDER BY q.id ASC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
