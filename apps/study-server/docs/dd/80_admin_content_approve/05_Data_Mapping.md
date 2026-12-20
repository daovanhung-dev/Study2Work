---
title: "Data Mapping"
order: 5
dd_id: "080"
api_name: "Phê duyệt nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_CONTENT_FOR_APPROVAL` | `SELECT` | `contents` |
| `query.py` | `APPROVE_ADMIN_CONTENT` | `UPDATE` | `contents` |
| `query.py` | `PUBLISH_ADMIN_LESSON` | `UPDATE` | `lessons` |
| `query.py` | `INSERT_ADMIN_CONTENT_REVIEW_AUDIT` | `INSERT` | `content_review_audit_logs` |

## SQL source excerpts

### `LOCK_ADMIN_CONTENT_FOR_APPROVAL` — SELECT

Source: `query.py`; identified tables: `contents`.

```sql
SELECT id, course_id, content_type, payload, status
FROM contents
WHERE id = :content_id
  AND deleted_at IS NULL
FOR UPDATE
```

### `APPROVE_ADMIN_CONTENT` — UPDATE

Source: `query.py`; identified tables: `contents`.

```sql
UPDATE contents
SET status = :target_status
WHERE id = :content_id
  AND deleted_at IS NULL
  AND status = 'PENDING_REVIEW'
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

### `PUBLISH_ADMIN_LESSON` — UPDATE

Source: `query.py`; identified tables: `lessons`.

```sql
UPDATE lessons
SET status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP
WHERE id = :lecture_id
  AND course_id = :course_id
  AND status = 'PENDING_REVIEW'
RETURNING id
```

### `INSERT_ADMIN_CONTENT_REVIEW_AUDIT` — INSERT

Source: `query.py`; identified tables: `content_review_audit_logs`.

```sql
INSERT INTO content_review_audit_logs (
    content_id,
    actor_user_id,
    previous_status,
    new_status,
    reason
)
VALUES (
    :content_id,
    :actor_user_id,
    :previous_status,
    :new_status,
    :reason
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
