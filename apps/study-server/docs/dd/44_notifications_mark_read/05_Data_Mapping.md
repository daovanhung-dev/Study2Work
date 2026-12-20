---
title: "Data Mapping"
order: 5
dd_id: "044"
api_name: "Đánh dấu một thông báo đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADDRESSABLE_NOTIFICATION` | `SELECT` | `notifications`, `notification_recipients`, `OF` |
| `query.py` | `UPSERT_NOTIFICATION_READ` | `INSERT` | `notifications`, `notification_recipients`, `SET` |
| `query.py` | `GET_READ_NOTIFICATION` | `SELECT` | `notifications`, `notification_recipients` |

## SQL source excerpts

### `FIND_ADDRESSABLE_NOTIFICATION` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`, `OF`.

```sql
SELECT n.id FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE n.id = :notification_id AND (n.user_id = :user_id OR r.user_id = :user_id)
FOR UPDATE OF n
```

### `UPSERT_NOTIFICATION_READ` — INSERT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`, `SET`.

```sql
INSERT INTO notification_recipients (notification_id, user_id, is_read, read_at)
SELECT n.id, :user_id, TRUE,
       CASE WHEN COALESCE(r.is_read, n.is_read, FALSE) THEN r.read_at ELSE CURRENT_TIMESTAMP END
FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE n.id = :notification_id AND (n.user_id = :user_id OR r.user_id = :user_id)
ON CONFLICT (notification_id, user_id)
DO UPDATE SET is_read = TRUE, read_at = COALESCE(notification_recipients.read_at, EXCLUDED.read_at)
RETURNING notification_id
```

### `GET_READ_NOTIFICATION` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`.

```sql
SELECT n.id, n.title, n.content, n.type,
       COALESCE(r.is_read, n.is_read, FALSE) AS is_read, r.read_at, n.created_at
FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE n.id = :notification_id AND (n.user_id = :user_id OR r.user_id = :user_id)
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `404`, `500`.
