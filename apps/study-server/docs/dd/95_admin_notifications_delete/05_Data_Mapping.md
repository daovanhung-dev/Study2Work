---
title: "Data Mapping"
order: 5
dd_id: "095"
api_name: "Admin xóa hoặc hủy notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_NOTIFICATION_FOR_DELETE` | `SELECT` | `notifications`, `OF` |
| `query.py` | `LOCK_ADMIN_NOTIFICATION_DELIVERIES_FOR_DELETE` | `SELECT` | `notification_deliveries`, `OF` |
| `query.py` | `DELETE_ADMIN_NOTIFICATION` | `DELETE` | `notifications` |

## SQL source excerpts

### `LOCK_ADMIN_NOTIFICATION_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `notifications`, `OF`.

```sql
SELECT n.id
FROM notifications AS n
WHERE n.id = :notification_id
FOR UPDATE OF n
```

### `LOCK_ADMIN_NOTIFICATION_DELIVERIES_FOR_DELETE` — SELECT

Source: `query.py`; identified tables: `notification_deliveries`, `OF`.

```sql
SELECT d.notification_id, d.channel, d.status
FROM notification_deliveries AS d
WHERE d.notification_id = :notification_id
ORDER BY d.channel ASC
FOR UPDATE OF d
```

### `DELETE_ADMIN_NOTIFICATION` — DELETE

Source: `query.py`; identified tables: `notifications`.

```sql
DELETE FROM notifications
WHERE id = :notification_id
RETURNING id, CURRENT_TIMESTAMP AS deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `422`, `status_code`.
