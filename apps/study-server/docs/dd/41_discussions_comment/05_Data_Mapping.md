---
title: "Data Mapping"
order: 5
dd_id: "041"
api_name: "Thêm bình luận/trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ROOT_FOR_COMMENT` | `SELECT` | `discussions`, `enrollments`, `courses`, `users` |
| `query.py` | `INSERT_DISCUSSION_COMMENT` | `INSERT` | `discussions` |
| `query.py` | `FIND_DISCUSSION_AUTHOR` | `SELECT` | `users` |

## SQL source excerpts

### `FIND_ROOT_FOR_COMMENT` — SELECT

Source: `query.py`; identified tables: `discussions`, `enrollments`, `courses`, `users`.

```sql
SELECT d.id, d.course_id, d.title, d.content, d.status, d.user_id,
       u.full_name AS author_full_name, u.avatar_url AS author_avatar_url
FROM discussions d
JOIN users u ON u.id = d.user_id
WHERE d.id = :discussion_id AND d.parent_id IS NULL AND d.status = 'ACTIVE'
  AND (
    (:is_student AND EXISTS (SELECT 1 FROM enrollments e WHERE e.user_id = :user_id
      AND e.course_id = d.course_id AND e.status = 'ACTIVE'))
    OR (:is_mentor AND EXISTS (SELECT 1 FROM courses c WHERE c.id = d.course_id
      AND c.mentor_id = :user_id))
  )
FOR UPDATE
```

### `INSERT_DISCUSSION_COMMENT` — INSERT

Source: `query.py`; identified tables: `discussions`.

```sql
INSERT INTO discussions (course_id, user_id, parent_id, title, content, status, created_at,
    updated_at)
VALUES (:course_id, :user_id, :parent_id, '', :content, 'ACTIVE', CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP)
RETURNING id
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
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
