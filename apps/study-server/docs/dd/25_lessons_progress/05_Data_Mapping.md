---
title: "Data Mapping"
order: 5
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LESSON_BY_ID` | `SELECT` | `lessons` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_LESSON_PROGRESS` | `SELECT` | `lesson_progress` |
| `query.py` | `INSERT_LESSON_PROGRESS_STATE` | `INSERT` | `lesson_progress` |
| `query.py` | `UPDATE_LESSON_PROGRESS_STATE` | `UPDATE` | `lesson_progress` |
| `query.py` | `COMPLETE_ENROLLMENT_IF_COURSE_PROGRESS_FINISHED` | `UPDATE` | `enrollments` |

## SQL source excerpts

### `FIND_LESSON_BY_ID` — SELECT

Source: `query.py`; identified tables: `lessons`.

```sql
SELECT
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS "order",
    l.status
FROM lessons AS l
WHERE l.id = :lesson_id
LIMIT 1
```

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT
    e.id
FROM enrollments AS e
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status IN ('ACTIVE', 'COMPLETED')
LIMIT 1
FOR UPDATE
```

### `FIND_LESSON_PROGRESS` — SELECT

Source: `query.py`; identified tables: `lesson_progress`.

```sql
SELECT
    lp.id,
    lp.status,
    lp.progress_percent,
    lp.completed_at,
    lp.position_seconds
FROM lesson_progress AS lp
WHERE lp.user_id = :user_id
  AND lp.lesson_id = :lesson_id
ORDER BY lp.id DESC
LIMIT 1
```

### `INSERT_LESSON_PROGRESS_STATE` — INSERT

Source: `query.py`; identified tables: `lesson_progress`.

```sql
INSERT INTO lesson_progress (
    user_id,
    lesson_id,
    status,
    progress_percent,
    last_accessed_at,
    completed_at,
    position_seconds
)
VALUES (
    :user_id,
    :lesson_id,
    :status,
    :progress_percent,
    CURRENT_TIMESTAMP,
    CASE WHEN :completed THEN CURRENT_TIMESTAMP ELSE NULL END,
    COALESCE(:position, 0)
)
RETURNING id
```

### `UPDATE_LESSON_PROGRESS_STATE` — UPDATE

Source: `query.py`; identified tables: `lesson_progress`.

```sql
UPDATE lesson_progress
SET
    status = :status,
    position_seconds = COALESCE(:position, position_seconds),
    progress_percent = :progress_percent,
    last_accessed_at = CURRENT_TIMESTAMP,
    completed_at = CASE
        WHEN :completed THEN COALESCE(completed_at, CURRENT_TIMESTAMP)
        ELSE NULL
    END
WHERE id = :progress_id
RETURNING id
```

### `COMPLETE_ENROLLMENT_IF_COURSE_PROGRESS_FINISHED` — UPDATE

Source: `query.py`; identified tables: `enrollments`.

```sql
UPDATE enrollments AS e
SET
    status = 'COMPLETED',
    completed_at = COALESCE(e.completed_at, CURRENT_TIMESTAMP)
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status = 'ACTIVE'
RETURNING e.id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_VALIDATION_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `422`, `403`, `500`.
