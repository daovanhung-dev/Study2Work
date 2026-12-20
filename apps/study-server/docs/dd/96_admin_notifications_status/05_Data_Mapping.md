---
title: "Data Mapping"
order: 5
dd_id: "096"
api_name: "Xem trạng thái delivery notification Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_NOTIFICATION_STATUS` | `SELECT` | `notification_deliveries`, `notifications`, `delivery_summary` |

## SQL source excerpts

### `FIND_ADMIN_NOTIFICATION_STATUS` — SELECT

Source: `query.py`; identified tables: `notification_deliveries`, `notifications`, `delivery_summary`.

```sql
WITH delivery_summary AS (
    SELECT
        d.notification_id,
        ARRAY_AGG(d.channel ORDER BY d.channel) AS channels,
        COUNT(*)::BIGINT AS delivery_count,
        COUNT(*) FILTER (WHERE d.status = 'QUEUED')::BIGINT AS queued_count,
        COUNT(*) FILTER (WHERE d.status = 'SENT')::BIGINT AS sent_count,
        COUNT(*) FILTER (WHERE d.status = 'FAILED')::BIGINT AS failed_count
    FROM notification_deliveries AS d
    WHERE d.notification_id = :notification_id
    GROUP BY d.notification_id
)
SELECT
    n.id,
    n.title,
    n.content,
    ds.channels,
    CASE
        WHEN ds.queued_count > 0 THEN 'QUEUED'
        WHEN ds.failed_count > 0 THEN 'FAILED'
        WHEN ds.sent_count = ds.delivery_count THEN 'SENT'
        ELSE NULL
    END AS status,
    n.created_at
FROM notifications AS n
JOIN delivery_summary AS ds ON ds.notification_id = n.id
WHERE n.id = :notification_id
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
