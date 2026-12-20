---
title: "Data Mapping"
order: 5
dd_id: "064"
api_name: "Theo dõi trạng thái gửi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_NOTIFICATION_STATUS` | `SELECT` | `notifications`, `notification_deliveries` |

## SQL source excerpts

### `FIND_NOTIFICATION_STATUS` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_deliveries`.

```sql
SELECT
    n.id AS notification_id,
    n.operation_id,
    n.sender_id,
    n.created_at AS submitted_at,
    COUNT(d.id)::BIGINT AS delivery_count,
    COUNT(d.id) FILTER (WHERE d.status = 'QUEUED')::BIGINT AS queued_count,
    COUNT(d.id) FILTER (WHERE d.status = 'SENT')::BIGINT AS sent_count,
    COUNT(d.id) FILTER (WHERE d.status = 'FAILED')::BIGINT AS failed_count,
    MAX(d.updated_at) AS updated_at
FROM notifications AS n
LEFT JOIN notification_deliveries AS d
    ON d.notification_id = n.id
WHERE n.id = :notification_id
GROUP BY n.id, n.operation_id, n.sender_id, n.created_at
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
