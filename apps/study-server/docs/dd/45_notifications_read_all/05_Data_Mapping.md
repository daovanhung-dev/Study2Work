---
title: "Data Mapping"
order: 5
dd_id: "045"
api_name: "Đánh dấu tất cả đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `MARK_ALL_USER_NOTIFICATIONS_READ` | `INSERT` | `notifications`, `notification_recipients`, `SET` |

## SQL source excerpts

### `MARK_ALL_USER_NOTIFICATIONS_READ` — INSERT

Source: `query.py`; identified tables: `notifications`, `notification_recipients`, `SET`.

```sql
INSERT INTO notification_recipients (notification_id, user_id, is_read, read_at)
SELECT n.id, :user_id, TRUE, CURRENT_TIMESTAMP
FROM notifications n
LEFT JOIN notification_recipients r ON r.notification_id = n.id AND r.user_id = :user_id
WHERE (n.user_id = :user_id OR r.user_id = :user_id)
  AND COALESCE(r.is_read, n.is_read, FALSE) = FALSE
ON CONFLICT (notification_id, user_id)
DO UPDATE SET is_read = TRUE, read_at = COALESCE(notification_recipients.read_at, CURRENT_TIMESTAMP)
WHERE notification_recipients.is_read = FALSE
RETURNING notification_id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `500`.
