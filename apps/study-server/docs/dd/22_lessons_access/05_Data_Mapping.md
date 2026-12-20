---
title: "Data Mapping"
order: 5
dd_id: "022"
api_name: "Kiểm tra quyền truy cập lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LESSON_BY_ID` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |

## SQL source excerpts

### `FIND_LESSON_BY_ID` — SELECT

Source: `query.py`; identified tables: `lessons`, `courses`.

```sql
SELECT
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS "order",
    l.status,
    c.status AS course_status
FROM lessons AS l
INNER JOIN courses AS c ON c.id = l.course_id
WHERE l.id = :lesson_id
LIMIT 1
```

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT
    e.id,
    e.status
FROM enrollments AS e
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status IN ('ACTIVE', 'COMPLETED')
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `403`, `500`.
