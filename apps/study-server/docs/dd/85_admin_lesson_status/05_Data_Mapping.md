---
title: "Data Mapping"
order: 5
dd_id: "085"
api_name: "Đổi trạng thái lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_LESSON_STATUS` | `SELECT` | `contents`, `lessons` |
| `query.py` | `UPDATE_ADMIN_LESSON_STATUS` | `UPDATE` | `lessons` |
| `query.py` | `INSERT_ADMIN_LESSON_STATUS_AUDIT` | `INSERT` | `lesson_status_audit_logs` |

## SQL source excerpts

### `LOCK_ADMIN_LESSON_STATUS` — SELECT

Source: `query.py`; identified tables: `contents`, `lessons`.

```sql
SELECT
    id,
    course_id,
    name AS title,
    content,
    video_url,
    sort_order AS "order",
    status,
    EXISTS (
        SELECT 1
        FROM contents AS content
        WHERE content.content_type = 'LESSON'
          AND content.payload ->> 'lecture_id' = lessons.id::text
          AND content.deleted_at IS NULL
          AND content.status IS DISTINCT FROM 'PUBLISHED'
    ) AS has_unapproved_content_review
FROM lessons
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
FOR UPDATE
```

### `UPDATE_ADMIN_LESSON_STATUS` — UPDATE

Source: `query.py`; identified tables: `lessons`.

```sql
UPDATE lessons
SET
    status = :status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :lesson_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    course_id,
    name AS title,
    content,
    video_url,
    sort_order AS "order",
    status
```

### `INSERT_ADMIN_LESSON_STATUS_AUDIT` — INSERT

Source: `query.py`; identified tables: `lesson_status_audit_logs`.

```sql
INSERT INTO lesson_status_audit_logs (
    lesson_id,
    actor_user_id,
    previous_status,
    new_status
)
VALUES (
    :lesson_id,
    :actor_user_id,
    :previous_status,
    :new_status
)
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
