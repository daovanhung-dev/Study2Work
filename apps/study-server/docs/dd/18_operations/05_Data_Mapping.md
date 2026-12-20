---
title: "Data Mapping"
order: 5
dd_id: "018"
api_name: "Theo dõi tác vụ bất đồng bộ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_NOTIFICATION_OPERATION` | `SELECT` | `notifications`, `notification_deliveries` |
| `query.py` | `FIND_STUDY_EXPORT_OPERATION` | `SELECT` | `study_operations`, `study_export_assets` |

## SQL source excerpts

### `FIND_NOTIFICATION_OPERATION` — SELECT

Source: `query.py`; identified tables: `notifications`, `notification_deliveries`.

```sql
SELECT
    n.operation_id AS id,
    n.sender_id AS owner_id,
    MIN(n.created_at) AS submitted_at,
    MAX(COALESCE(d.updated_at, n.created_at)) AS updated_at,
    CASE
        WHEN COUNT(d.id) = 0 OR COUNT(d.id) FILTER (WHERE d.status = 'QUEUED') > 0 THEN 'QUEUED'
        WHEN COUNT(d.id) FILTER (WHERE d.status = 'FAILED') > 0 THEN 'FAILED'
        ELSE 'SENT'
    END AS status,
    CASE
        WHEN COUNT(d.id) > 0 AND COUNT(d.id) FILTER (WHERE d.status = 'QUEUED') = 0
        THEN MAX(COALESCE(d.updated_at, n.created_at))
        ELSE NULL
    END AS completed_at
FROM notifications AS n
LEFT JOIN notification_deliveries AS d ON d.notification_id = n.id
WHERE n.operation_id = :operation_id
  AND n.sender_id = :owner_id
GROUP BY n.operation_id, n.sender_id
LIMIT 1
```

### `FIND_STUDY_EXPORT_OPERATION` — SELECT

Source: `query.py`; identified tables: `study_operations`, `study_export_assets`.

```sql
SELECT
    operation.id,
    operation.kind,
    operation.status,
    operation.owner_id,
    operation.submitted_at,
    operation.updated_at,
    operation.completed_at,
    operation.result,
    asset.id AS export_asset_id,
    asset.format AS export_format,
    asset.storage_key AS export_storage_key,
    asset.expires_at AS export_expires_at
FROM study_operations AS operation
LEFT JOIN study_export_assets AS asset ON asset.operation_id = operation.id
WHERE operation.id = :operation_id
  AND operation.owner_id = :owner_id
  AND operation.kind IN ('COMMUNITY_IMPACT_EXPORT', 'ADMIN_DIRECTORY_EXPORT')
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_OPERATION_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE`.
- HTTP status literals trong response helper: `404`, `500`, `503`.
