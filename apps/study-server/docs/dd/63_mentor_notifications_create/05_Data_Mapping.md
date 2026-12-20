---
title: "Data Mapping"
order: 5
dd_id: "063"
api_name: "Tạo và phát thông báo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_COMMON_MENTOR_COURSE_FOR_RECIPIENTS` | `SELECT` | `courses`, `enrollments`, `users` |
| `query.py` | `INSERT_NOTIFICATION` | `INSERT` | `notifications` |
| `query.py` | `INSERT_NOTIFICATION_DELIVERY` | `INSERT` | `notification_deliveries` |

## SQL source excerpts

### `FIND_COMMON_MENTOR_COURSE_FOR_RECIPIENTS` — SELECT

Source: `query.py`; identified tables: `courses`, `enrollments`, `users`.

```sql
SELECT
    c.id AS course_id,
    COUNT(DISTINCT u.id)::BIGINT AS matched_count
FROM courses AS c
JOIN enrollments AS e ON e.course_id = c.id
JOIN users AS u ON u.id = e.user_id
WHERE c.mentor_id = :mentor_id
  AND e.status = 'ACTIVE'
  AND u.role = 'STUDENT'
  AND u.id = ANY(:recipient_ids)
GROUP BY c.id
HAVING COUNT(DISTINCT u.id) = :recipient_count
ORDER BY c.id ASC
LIMIT 1
```

### `INSERT_NOTIFICATION` — INSERT

Source: `query.py`; identified tables: `notifications`.

```sql
INSERT INTO notifications (
    user_id,
    sender_id,
    title,
    content,
    type,
    is_read,
    created_at,
    operation_id
)
VALUES (
    :user_id,
    :sender_id,
    :title,
    :content,
    NULL,
    FALSE,
    CURRENT_TIMESTAMP,
    :operation_id
)
RETURNING id, created_at
```

### `INSERT_NOTIFICATION_DELIVERY` — INSERT

Source: `query.py`; identified tables: `notification_deliveries`.

```sql
INSERT INTO notification_deliveries (
    notification_id,
    channel,
    status,
    queued_at,
    updated_at
)
VALUES (
    :notification_id,
    :channel,
    'QUEUED',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_OPERATION_ACCEPTED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `422`, `status_code`.
