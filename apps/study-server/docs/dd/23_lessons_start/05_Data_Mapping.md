---
title: "Data Mapping"
order: 5
dd_id: "023"
api_name: "Khởi tạo/lưu lần bắt đầu học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LESSON_BY_ID` | `SELECT` | `lessons` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `UPSERT_LESSON_PROGRESS` | `INSERT` | `lesson_progress`, `SET` |

## SQL source excerpts

### `FIND_LESSON_BY_ID` — SELECT

Source: `query.py`; identified tables: `lessons`.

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
WHERE l.id = :lesson_id
LIMIT 1
```

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT
    e.id
FROM enrollments AS e
WHERE e.user_id = :user_id
  AND e.course_id = :course_id
  AND e.status IN ('ACTIVE', 'COMPLETED')
LIMIT 1
```

### `UPSERT_LESSON_PROGRESS` — INSERT

Source: `query.py`; identified tables: `lesson_progress`, `SET`.

```sql
INSERT INTO lesson_progress (
    user_id,
    lesson_id,
    status,
    last_accessed_at
)
VALUES (
    :user_id,
    :lesson_id,
    'IN_PROGRESS',
    CURRENT_TIMESTAMP
)
ON CONFLICT (user_id, lesson_id) DO UPDATE
SET status = CASE
    WHEN lesson_progress.status = 'COMPLETED' THEN lesson_progress.status
    ELSE 'IN_PROGRESS'
END, last_accessed_at = CURRENT_TIMESTAMP
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `403`, `500`.
