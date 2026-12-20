---
title: "Data Mapping"
order: 5
dd_id: "007"
api_name: "Tìm khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LIST_SEARCHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |
| `query.py` | `COUNT_SEARCHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |

## SQL source excerpts

### `LIST_SEARCHED_COURSES` — SELECT

Source: `query.py`; identified tables: `courses`, `categories`, `users`.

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
WHERE c.status = :status
  AND (CAST(:q_pattern AS TEXT) IS NULL OR LOWER(c.name) LIKE CAST(:q_pattern AS TEXT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
ORDER BY {order_by}
LIMIT :limit OFFSET :offset
```

### `COUNT_SEARCHED_COURSES` — SELECT

Source: `query.py`; identified tables: `courses`, `categories`, `users`.

```sql
SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE m.id IS NULL) AS missing_mentor_count
FROM courses AS c
LEFT JOIN users AS m ON m.id = c.mentor_id
WHERE c.status = :status
  AND (CAST(:q_pattern AS TEXT) IS NULL OR LOWER(c.name) LIKE CAST(:q_pattern AS TEXT))
  AND (CAST(:category AS BIGINT) IS NULL OR EXISTS (
      SELECT 1 FROM categories AS selected_category
      WHERE selected_category.id = c.category_id
        AND selected_category.id = CAST(:category AS BIGINT)
        AND selected_category.status = 'ACTIVE'
        AND selected_category.locale = 'vi-VN'
        AND selected_category.slug IN ({category_slugs})
  ))
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `422`.
