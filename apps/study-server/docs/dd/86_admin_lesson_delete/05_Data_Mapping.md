---
title: "Data Mapping"
order: 5
dd_id: "086"
api_name: "Xóa lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_LESSON_FOR_DELETE` | `SELECT` | `lessons` |
| `query.py` | `CHECK_ADMIN_LESSON_DELETE_DEPENDENCIES` | `SELECT` | `lesson_progress`, `resources`, `lesson_uploads` |
| `query.py` | `SOFT_DELETE_ADMIN_LESSON` | `UPDATE` | `lessons` |

## SQL source excerpts

### `LOCK_ADMIN_LESSON_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `lessons`.

```sql
SELECT id, status
FROM lessons
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
FOR UPDATE
```

### `CHECK_ADMIN_LESSON_DELETE_DEPENDENCIES` — SELECT

Source: `query.py`; identified tables: `lesson_progress`, `resources`, `lesson_uploads`.

```sql
SELECT
    EXISTS (
        SELECT 1
        FROM lesson_progress
        WHERE lesson_id = :lesson_id
    ) AS has_progress,
    EXISTS (
        SELECT 1
        FROM resources
        WHERE lesson_id = :lesson_id
    ) AS has_resources,
    EXISTS (
        SELECT 1
        FROM lesson_uploads
        WHERE lesson_id = :lesson_id
    ) AS has_uploads
```

### `SOFT_DELETE_ADMIN_LESSON` — UPDATE

Source: `query.py`; identified tables: `lessons`.

```sql
UPDATE lessons
SET
    status = 'DELETED',
    updated_at = CURRENT_TIMESTAMP
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    updated_at AS deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
