---
title: "Data Mapping"
order: 5
dd_id: "099"
api_name: "Điều chỉnh trạng thái kiểm duyệt discussion"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_DISCUSSION_FOR_MODERATION` | `SELECT` | `discussions`, `users`, `OF` |
| `query.py` | `UPDATE_ADMIN_DISCUSSION_MODERATION` | `UPDATE` | `discussions` |
| `query.py` | `INSERT_ADMIN_DISCUSSION_MODERATION_EVENT` | `INSERT` | `discussion_moderation_events` |

## SQL source excerpts

### `LOCK_ADMIN_DISCUSSION_FOR_MODERATION` — SELECT

Source: `query.py`; identified tables: `discussions`, `users`, `OF`.

```sql
SELECT
    d.id,
    d.course_id,
    d.content,
    d.moderation_status AS status,
    u.id AS author_id,
    u.full_name AS author_full_name,
    u.avatar_url AS author_avatar_url
FROM discussions AS d
LEFT JOIN users AS u ON u.id = d.user_id
WHERE d.id = :discussion_id
  AND d.deleted_at IS NULL
FOR UPDATE OF d
```

### `UPDATE_ADMIN_DISCUSSION_MODERATION` — UPDATE

Source: `query.py`; identified tables: `discussions`.

```sql
UPDATE discussions
SET moderation_status = :new_status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :discussion_id
  AND deleted_at IS NULL
RETURNING id
```

### `INSERT_ADMIN_DISCUSSION_MODERATION_EVENT` — INSERT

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
    :action,
    :reason,
    :previous_status,
    :new_status,
    CAST(:trace_id AS UUID)
)
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
