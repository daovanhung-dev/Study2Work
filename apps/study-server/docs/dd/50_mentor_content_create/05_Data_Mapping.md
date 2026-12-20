---
title: "Data Mapping"
order: 5
dd_id: "050"
api_name: "Tạo nội dung mới Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `NEXT_ROOT_CONTENT_ORDER` | `SELECT` | `contents` |
| `query.py` | `INSERT_CONTENT` | `INSERT` | `contents` |

## SQL source excerpts

### `LOCK_MENTOR_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT
    id,
    mentor_id
FROM courses
WHERE id = :course_id
LIMIT 1
FOR UPDATE
```

### `NEXT_ROOT_CONTENT_ORDER` — SELECT

Source: `query.py`; identified tables: `contents`.

```sql
SELECT GREATEST(COALESCE(MAX(content_order::BIGINT) + 1, 0), 0) AS next_order
FROM contents
WHERE course_id = :course_id
  AND parent_id IS NULL
  AND deleted_at IS NULL
```

### `INSERT_CONTENT` — INSERT

Source: `query.py`; identified tables: `contents`.

```sql
INSERT INTO contents (
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order
)
VALUES (
    :course_id,
    :content_type,
    :title,
    CAST(:payload AS JSONB),
    :status,
    NULL,
    :content_order
)
RETURNING
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `403`.
