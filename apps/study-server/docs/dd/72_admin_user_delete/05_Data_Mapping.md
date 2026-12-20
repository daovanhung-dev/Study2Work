---
title: "Data Mapping"
order: 5
dd_id: "072"
api_name: "Xóa user theo policy AC-31"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `SOFT_DELETE_ADMIN_USER` | `UPDATE` | `users` |

## SQL source excerpts

### `SOFT_DELETE_ADMIN_USER` — UPDATE

Source: `query.py`; identified tables: `users`.

```sql
UPDATE users
SET
    status = 'DELETED',
    updated_at = CURRENT_TIMESTAMP
WHERE id = :user_id
  AND status IS DISTINCT FROM 'DELETED'
RETURNING
    id,
    updated_at AS deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
