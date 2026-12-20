---
title: "Data Mapping"
order: 5
dd_id: "062"
api_name: "Lấy tập người nhận"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_ACTIVE_COURSE_STUDENTS` | `SELECT` | `courses`, `enrollments`, `users` |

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

### `LIST_ACTIVE_COURSE_STUDENTS` — SELECT

Source: `query.py`; identified tables: `courses`, `enrollments`, `users`.

```sql
SELECT DISTINCT
    u.id,
    u.full_name,
    u.avatar_url
FROM courses AS c
JOIN enrollments AS e ON e.course_id = c.id
JOIN users AS u ON u.id = e.user_id
WHERE c.id = :course_id
  AND c.mentor_id = :mentor_id
  AND e.status = 'ACTIVE'
  AND u.role = 'STUDENT'
ORDER BY u.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
