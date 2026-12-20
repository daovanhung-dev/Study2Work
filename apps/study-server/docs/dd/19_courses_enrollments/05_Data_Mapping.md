---
title: "Data Mapping"
order: 5
dd_id: "019"
api_name: "Tạo quyền học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ENROLLMENT_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `INSERT_ENROLLMENT` | `INSERT` | `enrollments` |
| `query.py` | `INSERT_INITIAL_LESSON_PROGRESS` | `INSERT` | `lessons`, `lesson_progress` |

## SQL source excerpts

### `LOCK_ENROLLMENT_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT id, status
FROM courses
WHERE id = :course_id
FOR UPDATE
```

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT id FROM enrollments
WHERE user_id = :user_id AND course_id = :course_id AND status = 'ACTIVE'
LIMIT 1
```

### `INSERT_ENROLLMENT` — INSERT

Source: `query.py`; identified tables: `enrollments`.

```sql
INSERT INTO enrollments (user_id, course_id, status, enrolled_at)
VALUES (:user_id, :course_id, 'ACTIVE', CURRENT_TIMESTAMP)
RETURNING id, course_id, user_id, status, enrolled_at, completed_at
```

### `INSERT_INITIAL_LESSON_PROGRESS` — INSERT

Source: `query.py`; identified tables: `lessons`, `lesson_progress`.

```sql
INSERT INTO lesson_progress (user_id, lesson_id, status, progress_percent)
SELECT :user_id, l.id, 'NOT_STARTED', 0
FROM lessons AS l
WHERE l.course_id = :course_id AND l.status = 'PUBLISHED'
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_STATE_CONFLICT`.
- HTTP status literals trong response helper: `422`, `500`, `404`, `409`.
