---
title: "Data Mapping"
order: 5
dd_id: "066"
api_name: "Lấy analytics tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `AGGREGATE_COURSE_ACTIVITY` | `SELECT` | `lesson_progress`, `activity_by_student_lesson`, `lessons`, `users`, `courses` |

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

### `AGGREGATE_COURSE_ACTIVITY` — SELECT

Source: `query.py`; identified tables: `lesson_progress`, `activity_by_student_lesson`, `lessons`, `users`, `courses`.

```sql
WITH activity_by_student_lesson AS (
    SELECT
        lp.user_id,
        lp.lesson_id,
        MAX(lp.last_accessed_at) AS last_accessed_at
    FROM lesson_progress AS lp
    JOIN lessons AS l ON l.id = lp.lesson_id
    JOIN users AS u ON u.id = lp.user_id
    JOIN courses AS c ON c.id = l.course_id
    WHERE c.id = :course_id
      AND c.mentor_id = :mentor_id
      AND l.status = 'PUBLISHED'
      AND u.role = 'STUDENT'
      AND lp.last_accessed_at IS NOT NULL
    GROUP BY lp.user_id, lp.lesson_id
)
SELECT
    COUNT(*) AS tracked_lesson_accesses,
    COUNT(DISTINCT user_id) AS students_with_activity,
    MAX(last_accessed_at) AS last_activity_at
FROM activity_by_student_lesson
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
