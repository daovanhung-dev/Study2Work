---
title: "Data Mapping"
order: 5
dd_id: "094"
api_name: "Admin cập nhật notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_NOTIFICATION` | `SELECT` | `notifications`, `OF` |
| `query.py` | `LOCK_ADMIN_NOTIFICATION_DELIVERIES` | `SELECT` | `notification_deliveries`, `OF` |
| `query.py` | `UPDATE_ADMIN_NOTIFICATION` | `UPDATE` | `notifications` |

## SQL source excerpts

### `LOCK_ADMIN_NOTIFICATION` — SELECT

Source: `query.py`; identified tables: `notifications`, `OF`.

```sql
SELECT n.id, n.title, n.content, n.created_at
FROM notifications AS n
WHERE n.id = :notification_id
FOR UPDATE OF n
```

### `LOCK_ADMIN_NOTIFICATION_DELIVERIES` — SELECT

Source: `query.py`; identified tables: `notification_deliveries`, `OF`.

```sql
SELECT d.notification_id, d.channel, d.status
FROM notification_deliveries AS d
WHERE d.notification_id = :notification_id
ORDER BY d.channel ASC
FOR UPDATE OF d
```

### `UPDATE_ADMIN_NOTIFICATION` — UPDATE

Source: `query.py`; identified tables: `notifications`.

```sql
UPDATE notifications
SET title = :title,
    content = :content
WHERE id = :notification_id
RETURNING id, title, content, created_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `422`, `status_code`.
