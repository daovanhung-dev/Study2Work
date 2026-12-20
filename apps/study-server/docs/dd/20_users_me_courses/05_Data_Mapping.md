---
title: "Data Mapping"
order: 5
dd_id: "020"
api_name: "Lấy danh sách khóa học đã đăng ký"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_USER_COURSES` | `SELECT` | `enrollments`, `courses` |
| `query.py` | `LIST_USER_COURSES` | `SELECT` | `enrollments`, `courses`, `categories` |

## SQL source excerpts

### `COUNT_USER_COURSES` — SELECT

Source: `query.py`; identified tables: `enrollments`, `courses`.

```sql
SELECT COUNT(*) AS total
FROM enrollments e JOIN courses c ON c.id = e.course_id
WHERE e.user_id = :user_id AND (CAST(:status AS VARCHAR) IS NULL OR e.status = CAST(:status AS
    VARCHAR))
```

### `LIST_USER_COURSES` — SELECT

Source: `query.py`; identified tables: `enrollments`, `courses`, `categories`.

```sql
SELECT c.id AS course_id, c.name, c.description, c.thumbnail_url,
       c.status AS course_status, e.status AS enrollment_status, e.enrolled_at,
       CASE WHEN category.id IS NULL THEN NULL ELSE jsonb_build_object(
           'id', category.id,
           'name', category.name,
           'slug', category.slug
       ) END AS category
FROM enrollments e JOIN courses c ON c.id = e.course_id
LEFT JOIN categories AS category
    ON category.id = c.category_id
   AND category.status = 'ACTIVE'
   AND category.locale = 'vi-VN'
   AND category.slug IN ({category_slugs})
WHERE e.user_id = :user_id AND (CAST(:status AS VARCHAR) IS NULL OR e.status = CAST(:status AS
    VARCHAR))
ORDER BY e.enrolled_at DESC, e.id DESC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
