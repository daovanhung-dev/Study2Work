---
title: "Data Mapping"
order: 5
dd_id: "067"
api_name: "Lấy tiến độ Student"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_ACTIVE_STUDENT` | `SELECT` | `enrollments`, `courses`, `users` |
| `query.py` | `LIST_STUDENT_LESSON_PROGRESS` | `SELECT` | `enrollments`, `lessons`, `lesson_progress`, `course_students`, `courses`, `users`, `published_lessons`, `latest_progress` |

## SQL source excerpts

### `FIND_MENTOR_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT
    id,
    mentor_id
FROM courses
WHERE id = :course_id
LIMIT 1
```

### `FIND_ACTIVE_STUDENT` — SELECT

Source: `query.py`; identified tables: `enrollments`, `courses`, `users`.

```sql
SELECT DISTINCT
    u.id,
    u.full_name,
    u.avatar_url
FROM enrollments AS e
JOIN courses AS c ON c.id = e.course_id
JOIN users AS u ON u.id = e.user_id
WHERE c.id = :course_id
  AND c.mentor_id = :mentor_id
  AND e.status = 'ACTIVE'
  AND u.role = 'STUDENT'
  AND u.id = :student_id
LIMIT 1
```

### `LIST_STUDENT_LESSON_PROGRESS` — SELECT

Source: `query.py`; identified tables: `enrollments`, `lessons`, `lesson_progress`, `course_students`, `courses`, `users`, `published_lessons`, `latest_progress`.

```sql
WITH course_students AS (
    SELECT DISTINCT u.id
    FROM enrollments AS e
    JOIN courses AS c ON c.id = e.course_id
    JOIN users AS u ON u.id = e.user_id
    WHERE c.id = :course_id
      AND c.mentor_id = :mentor_id
      AND e.status = 'ACTIVE'
      AND u.role = 'STUDENT'
      AND u.id = :student_id
),
published_lessons AS (
    SELECT
        l.id,
        l.name AS title,
        l.sort_order AS lesson_order
    FROM lessons AS l
    WHERE l.course_id = :course_id
      AND l.status = 'PUBLISHED'
),
latest_progress AS (
    SELECT DISTINCT ON (lp.user_id, lp.lesson_id)
        lp.id,
        lp.user_id,
        lp.lesson_id,
        lp.status,
        lp.progress_percent,
        lp.last_accessed_at,
        lp.completed_at
    FROM lesson_progress AS lp
    JOIN published_lessons AS pl ON pl.id = lp.lesson_id
    WHERE lp.user_id = :student_id
    ORDER BY
        lp.user_id,
        lp.lesson_id,
        lp.last_accessed_at DESC NULLS LAST,
        lp.id DESC
)
SELECT
    pl.id AS lesson_id,
    pl.title,
    pl.lesson_order AS "order",
    CASE
        WHEN lp.id IS NULL THEN 'NOT_STARTED'
        ELSE lp.status
    END AS progress_status,
    CASE
        WHEN lp.id IS NULL THEN 0
        ELSE lp.progress_percent
    END AS progress_percent,
    lp.last_accessed_at,
    lp.completed_at
FROM course_students AS cs
CROSS JOIN published_lessons AS pl
LEFT JOIN latest_progress AS lp
    ON lp.user_id = cs.id
   AND lp.lesson_id = pl.id
ORDER BY pl.lesson_order ASC, pl.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
