---
title: "Data Mapping"
order: 5
dd_id: "043"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_USER_NOTIFICATIONS` | `SELECT` | `notifications`, `notification_recipients` |
| `query.py` | `LIST_USER_NOTIFICATIONS` | `SELECT` | `notifications`, `notification_recipients` |

## SQL source excerpts

### `COUNT_USER_NOTIFICATIONS` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`.

```sql
SELECT COUNT(*) AS total
FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE (n.user_id = :user_id OR r.user_id = :user_id)
  AND (NOT :unread_only OR COALESCE(r.is_read, n.is_read, FALSE) = FALSE)
```

### `LIST_USER_NOTIFICATIONS` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`.

```sql
SELECT n.id, n.title, n.content, n.type,
       COALESCE(r.is_read, n.is_read, FALSE) AS is_read,
       r.read_at, n.created_at
FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE (n.user_id = :user_id OR r.user_id = :user_id)
  AND (NOT :unread_only OR COALESCE(r.is_read, n.is_read, FALSE) = FALSE)
ORDER BY n.created_at DESC, n.id DESC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `500`.
