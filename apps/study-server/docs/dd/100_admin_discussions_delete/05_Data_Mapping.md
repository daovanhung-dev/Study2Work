---
title: "Data Mapping"
order: 5
dd_id: "100"
api_name: "Xóa discussion theo policy"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_DISCUSSION_FOR_DELETE` | `SELECT` | `discussions` |
| `query.py` | `SOFT_DELETE_ADMIN_DISCUSSION` | `UPDATE` | `discussions` |
| `query.py` | `INSERT_ADMIN_DISCUSSION_DELETE_EVENT` | `INSERT` | `discussion_moderation_events` |

## SQL source excerpts

### `LOCK_ADMIN_DISCUSSION_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `discussions`.

```sql
SELECT id, moderation_status
FROM discussions
WHERE id = :discussion_id
  AND deleted_at IS NULL
FOR UPDATE
```

### `SOFT_DELETE_ADMIN_DISCUSSION` — UPDATE

Source: `query.py`; identified tables: `discussions`.

```sql
UPDATE discussions
SET deleted_at = CURRENT_TIMESTAMP,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :discussion_id
  AND deleted_at IS NULL
RETURNING id, deleted_at, moderation_status
```

### `INSERT_ADMIN_DISCUSSION_DELETE_EVENT` — INSERT

Source: `query.py`; identified tables: `discussion_moderation_events`.

```sql
INSERT INTO discussion_moderation_events (
    discussion_id,
    actor_user_id,
    action,
    reason,
    previous_moderation_status,
    new_moderation_status,
    trace_id
)
VALUES (
    :discussion_id,
    :actor_user_id,
    'DELETE',
    NULL,
    :moderation_status,
    :moderation_status,
    CAST(:trace_id AS UUID)
)
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
