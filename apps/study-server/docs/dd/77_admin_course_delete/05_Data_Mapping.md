---
title: "Data Mapping"
order: 5
dd_id: "077"
api_name: "Xóa khóa học Admin theo policy AC-32"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_COURSE_FOR_DELETE` | `SELECT` | `courses` |
| `query.py` | `CHECK_ADMIN_COURSE_DELETE_DEPENDENCIES` | `SELECT` | `enrollments`, `contents`, `lessons`, `quizzes`, `assignments` |
| `query.py` | `SOFT_DELETE_ADMIN_COURSE` | `UPDATE` | `courses` |

## SQL source excerpts

### `LOCK_ADMIN_COURSE_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT id
FROM courses
WHERE id = :course_id
  AND status IS DISTINCT FROM 'DELETED'
FOR UPDATE
```

### `CHECK_ADMIN_COURSE_DELETE_DEPENDENCIES` — SELECT

Source: `query.py`; identified tables: `enrollments`, `contents`, `lessons`, `quizzes`, `assignments`.

```sql
SELECT
    EXISTS (
        SELECT 1
        FROM enrollments AS enrollment
        WHERE enrollment.course_id = :course_id
    ) AS has_enrollments,
    (
        EXISTS (
            SELECT 1
            FROM contents AS content
            WHERE content.course_id = :course_id
              AND content.deleted_at IS NULL
        )
        OR EXISTS (
            SELECT 1
            FROM lessons AS lesson
            WHERE lesson.course_id = :course_id
        )
        OR EXISTS (
            SELECT 1
            FROM quizzes AS quiz
            WHERE quiz.course_id = :course_id
        )
        OR EXISTS (
            SELECT 1
            FROM assignments AS assignment
            WHERE assignment.course_id = :course_id
        )
    ) AS has_content
```

### `SOFT_DELETE_ADMIN_COURSE` — UPDATE

Source: `query.py`; identified tables: `courses`.

```sql
UPDATE courses
SET
    status = 'DELETED',
    updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    updated_at AS deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
