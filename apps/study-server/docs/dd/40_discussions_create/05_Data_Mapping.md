---
title: "Data Mapping"
order: 5
dd_id: "040"
api_name: "Tạo topic/câu hỏi mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `INSERT_ROOT_DISCUSSION` | `INSERT` | `discussions` |
| `query.py` | `FIND_DISCUSSION_AUTHOR` | `SELECT` | `users` |

## SQL source excerpts

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT id FROM enrollments
WHERE user_id = :user_id AND course_id = :course_id AND status = 'ACTIVE'
LIMIT 1
```

### `INSERT_ROOT_DISCUSSION` — INSERT

Source: `query.py`; identified tables: `discussions`.

```sql
INSERT INTO discussions (course_id, user_id, parent_id, title, content, status, created_at,
    updated_at)
VALUES (:course_id, :user_id, NULL, :title, :content, 'ACTIVE', CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP)
RETURNING id, course_id, title, content, status, created_at
```

### `FIND_DISCUSSION_AUTHOR` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT id AS author_id, full_name AS author_full_name, avatar_url AS author_avatar_url
FROM users WHERE id = :user_id
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `422`, `500`, `403`.
