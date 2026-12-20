---
title: "Data Mapping"
order: 5
dd_id: "042"
api_name: "Tải lại thread thảo luận"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ACCESSIBLE_DISCUSSION` | `SELECT` | `discussions`, `enrollments`, `courses`, `users` |
| `query.py` | `LIST_ACTIVE_COMMENTS` | `SELECT` | `discussions`, `users` |

## SQL source excerpts

### `FIND_ACCESSIBLE_DISCUSSION` — SELECT

Source: `query.py`; identified tables: `discussions`, `enrollments`, `courses`, `users`.

```sql
SELECT d.id, d.course_id, d.title, d.content, d.status,
       u.id AS author_id, u.full_name AS author_full_name, u.avatar_url AS author_avatar_url
FROM discussions d
JOIN users u ON u.id = d.user_id
WHERE d.id = :discussion_id AND d.parent_id IS NULL AND d.status = 'ACTIVE'
  AND (
    (:is_student AND EXISTS (SELECT 1 FROM enrollments e WHERE e.user_id = :user_id
      AND e.course_id = d.course_id AND e.status = 'ACTIVE'))
    OR (:is_mentor AND EXISTS (SELECT 1 FROM courses c WHERE c.id = d.course_id
      AND c.mentor_id = :user_id))
  )
LIMIT 1
```

### `LIST_ACTIVE_COMMENTS` — SELECT

Source: `query.py`; identified tables: `discussions`, `users`.

```sql
SELECT d.id, d.parent_id AS discussion_id, d.content, d.created_at,
       u.id AS author_id, u.full_name AS author_full_name, u.avatar_url AS author_avatar_url
FROM discussions d
JOIN users u ON u.id = d.user_id
WHERE d.parent_id = :discussion_id AND d.status = 'ACTIVE'
ORDER BY d.created_at ASC, d.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
