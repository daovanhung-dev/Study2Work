---
title: "Data Mapping"
order: 5
dd_id: "015"
api_name: "Kiểm tra trạng thái enrollment"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_USER_ENROLLMENT` | `SELECT` | `enrollments` |

## SQL source excerpts

### `FIND_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT
    c.id,
    c.status
FROM courses AS c
WHERE c.id = :course_id
LIMIT 1
```

### `FIND_USER_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT
    e.id,
    e.user_id,
    e.course_id,
    e.status,
    e.enrolled_at,
    e.completed_at
FROM enrollments AS e
WHERE e.course_id = :course_id
  AND e.user_id = :user_id
ORDER BY e.id DESC
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
