---
title: "Data Mapping"
order: 5
dd_id: "103"
api_name: "Xuất báo cáo tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `INSERT_COMMUNITY_EXPORT_OPERATION` | `INSERT` | `study_operations` |

## SQL source excerpts

### `INSERT_COMMUNITY_EXPORT_OPERATION` — INSERT

Source: `query.py`; identified tables: `study_operations`.

```sql
INSERT INTO study_operations (
    id,
    kind,
    status,
    owner_id,
    request_data
)
VALUES (
    :id,
    'COMMUNITY_IMPACT_EXPORT',
    'QUEUED',
    :owner_id,
    CAST(:request_data AS JSONB)
)
RETURNING id, kind, status, owner_id, submitted_at, updated_at, completed_at, result
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_OPERATION_ACCEPTED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `503`, `500`.
