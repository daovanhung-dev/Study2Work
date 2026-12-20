---
title: "Data Mapping"
order: 5
dd_id: "098"
api_name: "Lấy đầy đủ thread + report detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_DISCUSSION_DETAIL` | `SELECT` | `discussions`, `users` |
| `query.py` | `LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS` | `SELECT` | `discussions`, `users` |

## SQL source excerpts

### `FIND_ADMIN_DISCUSSION_DETAIL` — SELECT

Source: `query.py`; identified tables: `discussions`, `users`.

```sql
SELECT
    d.id,
    d.course_id,
    d.content,
    d.moderation_status AS status,
    u.id AS author_id,
    u.full_name AS author_full_name,
    u.avatar_url AS author_avatar_url
FROM discussions AS d
LEFT JOIN users AS u ON u.id = d.user_id
WHERE d.id = :discussion_id
```

### `LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS` — SELECT

Source: `query.py`; identified tables: `discussions`, `users`.

```sql
SELECT
    child.id,
    child.parent_id AS discussion_id,
    child.content,
    child.created_at,
    u.id AS author_id,
    u.full_name AS author_full_name,
    u.avatar_url AS author_avatar_url
FROM discussions AS child
LEFT JOIN users AS u ON u.id = child.user_id
WHERE child.parent_id = :discussion_id
ORDER BY child.created_at ASC, child.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
