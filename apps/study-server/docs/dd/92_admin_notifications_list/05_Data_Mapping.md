---
title: "Data Mapping"
order: 5
dd_id: "092"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_NOTIFICATIONS` | `SELECT` | `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary` |
| `query.py` | `LIST_ADMIN_NOTIFICATIONS` | `SELECT` | `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary` |

## SQL source excerpts

### `COUNT_ADMIN_NOTIFICATIONS` — SELECT

Source: `query.py`; identified tables: `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary`.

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
    GROUP BY d.notification_id
),
notification_rows AS (
    SELECT
        n.id,
        n.title,
        n.content,
        n.created_at,
        ds.channels,
        CASE
            WHEN ds.queued_count > 0 THEN 'QUEUED'
            WHEN ds.failed_count > 0 THEN 'FAILED'
            WHEN ds.sent_count = ds.delivery_count THEN 'SENT'
            ELSE NULL
        END AS status
    FROM notifications AS n
    JOIN delivery_summary AS ds ON ds.notification_id = n.id
    WHERE ds.delivery_count > 0
)
SELECT COUNT(*)::BIGINT AS total
FROM notification_rows AS n
WHERE (CAST(:status AS TEXT) IS NULL OR n.status = CAST(:status AS TEXT))
  AND (CAST(:channel AS VARCHAR) IS NULL OR CAST(:channel AS VARCHAR) = ANY(n.channels))
  AND (
      CAST(:q_pattern AS VARCHAR) IS NULL
      OR n.title ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
      OR n.content ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
  )
```

### `LIST_ADMIN_NOTIFICATIONS` — SELECT

Source: `query.py`; identified tables: `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary`.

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
    GROUP BY d.notification_id
),
notification_rows AS (
    SELECT
        n.id,
        n.title,
        n.content,
        n.created_at,
        ds.channels,
        CASE
            WHEN ds.queued_count > 0 THEN 'QUEUED'
            WHEN ds.failed_count > 0 THEN 'FAILED'
            WHEN ds.sent_count = ds.delivery_count THEN 'SENT'
            ELSE NULL
        END AS status
    FROM notifications AS n
    JOIN delivery_summary AS ds ON ds.notification_id = n.id
    WHERE ds.delivery_count > 0
)
SELECT n.id, n.title, n.content, n.channels, n.status, n.created_at
FROM notification_rows AS n
WHERE (CAST(:status AS TEXT) IS NULL OR n.status = CAST(:status AS TEXT))
  AND (CAST(:channel AS VARCHAR) IS NULL OR CAST(:channel AS VARCHAR) = ANY(n.channels))
  AND (
      CAST(:q_pattern AS VARCHAR) IS NULL
      OR n.title ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
      OR n.content ILIKE CAST(:q_pattern AS VARCHAR) ESCAPE '!'
  )
ORDER BY n.created_at DESC, n.id DESC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE`.
- HTTP status literals trong response helper: `422`, `500`, `503`.
