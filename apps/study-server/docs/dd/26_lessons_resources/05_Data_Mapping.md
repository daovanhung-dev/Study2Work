---
title: "Data Mapping"
order: 5
dd_id: "026"
api_name: "Lấy tài nguyên đính kèm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CHECK_PUBLISHED_LESSON` | `SELECT` | `lessons`, `courses` |
| `query.py` | `CHECK_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_LESSON_RESOURCES` | `SELECT` | `resources` |

## SQL source excerpts

### `CHECK_PUBLISHED_LESSON` — SELECT

Source: `query.py`; identified tables: `lessons`, `courses`.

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
JOIN courses AS c ON c.id = l.course_id
WHERE l.id = :lesson_id
  AND l.status = 'PUBLISHED'
  AND c.status = 'PUBLISHED'
LIMIT 1
```

### `CHECK_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT 1
FROM enrollments AS e
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status = 'ACTIVE'
LIMIT 1
```

### `FIND_LESSON_RESOURCES` — SELECT

Source: `query.py`; identified tables: `resources`.

```sql
SELECT
    r.id,
    r.lesson_id,
    r.name,
    r.resource_type AS type,
    NULL::text AS url
FROM resources AS r
WHERE r.lesson_id = :lesson_id
ORDER BY r.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `404`, `500`, `403`.
