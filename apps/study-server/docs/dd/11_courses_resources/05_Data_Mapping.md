---
title: "Data Mapping"
order: 5
dd_id: "011"
api_name: "Lấy danh sách tài nguyên"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_PUBLISHED_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_COURSE_RESOURCES` | `SELECT` | `lessons`, `resources` |

## SQL source excerpts

### `FIND_PUBLISHED_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT
    c.id,
    c.status
FROM courses AS c
WHERE c.id = :course_id
  AND c.status = 'PUBLISHED'
LIMIT 1
```

### `FIND_COURSE_RESOURCES` — SELECT

Source: `query.py`; identified tables: `lessons`, `resources`.

```sql
SELECT
    r.id,
    r.lesson_id,
    r.name,
    r.resource_type,
    r.url,
    r.visibility
FROM lessons AS l
INNER JOIN resources AS r ON r.lesson_id = l.id
WHERE l.course_id = :course_id
  AND l.status = 'PUBLISHED'
  AND r.visibility = 'PUBLIC'
ORDER BY r.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
