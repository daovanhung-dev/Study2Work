---
title: "Data Mapping"
order: 5
dd_id: "046"
api_name: "Lấy course Mentor được quản lý"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_MENTOR_COURSES` | `SELECT` | `courses`, `users` |
| `query.py` | `COUNT_MENTOR_COURSES_BY_STATUS` | `SELECT` | `courses`, `users` |
| `query.py` | `LIST_MENTOR_COURSES` | `SELECT` | `courses`, `users`, `categories` |
| `query.py` | `LIST_MENTOR_COURSES_BY_STATUS` | `SELECT` | `courses`, `users`, `categories` |

## SQL source excerpts

### `COUNT_MENTOR_COURSES` — SELECT

Source: `query.py`; identified tables: `courses`, `users`.

```sql
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
```

### `COUNT_MENTOR_COURSES_BY_STATUS` — SELECT

Source: `query.py`; identified tables: `courses`, `users`.

```sql
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
  AND c.status = :status
```

### `LIST_MENTOR_COURSES` — SELECT

Source: `query.py`; identified tables: `courses`, `users`, `categories`.

```sql
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.status,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url,
    category.id AS category_id,
    category.name AS category_name,
    category.slug AS category_slug
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
ORDER BY c.created_at DESC, c.id ASC
LIMIT :limit OFFSET :offset
```

### `LIST_MENTOR_COURSES_BY_STATUS` — SELECT

Source: `query.py`; identified tables: `courses`, `users`, `categories`.

```sql
SELECT
    c.id,
    c.name AS title,
    c.description,
    c.thumbnail_url,
    c.status,
    m.id AS mentor_id,
    m.full_name AS mentor_full_name,
    m.avatar_url AS mentor_avatar_url,
    category.id AS category_id,
    category.name AS category_name,
    category.slug AS category_slug
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE c.mentor_id = :mentor_id
  AND c.status IS DISTINCT FROM 'DELETED'
  AND c.status = :status
ORDER BY c.created_at DESC, c.id ASC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `422`.
