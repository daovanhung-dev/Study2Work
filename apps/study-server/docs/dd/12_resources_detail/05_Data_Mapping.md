---
title: "Data Mapping"
order: 5
dd_id: "012"
api_name: "Lấy metadata / signed URL"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `RESOURCE_BY_ID` | `SELECT` | `resources` |
| `query.py` | `PUBLISHED_PARENT_COURSE` | `SELECT` | `lessons`, `courses` |
| `query.py` | `ACTIVE_COURSE_ENROLLMENT` | `SELECT` | `enrollments` |

## SQL source excerpts

### `RESOURCE_BY_ID` — SELECT

Source: `query.py`; identified tables: `resources`.

```sql
SELECT
    r.id,
    r.lesson_id,
    r.name,
    r.resource_type AS type,
    r.url,
    r.visibility,
    r.storage_key
FROM resources AS r
WHERE r.id = :resource_id
LIMIT 1
```

### `PUBLISHED_PARENT_COURSE` — SELECT

Source: `query.py`; identified tables: `lessons`, `courses`.

```sql
SELECT
    l.id AS lesson_id,
    l.course_id,
    c.id AS course_id,
    c.status AS course_status
FROM lessons AS l
JOIN courses AS c ON c.id = l.course_id
WHERE l.id = :lesson_id
  AND l.status IS DISTINCT FROM 'DELETED'
  AND c.status = 'PUBLISHED'
LIMIT 1
```

### `ACTIVE_COURSE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT 1
FROM enrollments AS e
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status = 'ACTIVE'
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`, `DESIGN_DEPENDENCY_UNAVAILABLE`.
- HTTP status literals trong response helper: `404`, `500`, `403`, `503`.
