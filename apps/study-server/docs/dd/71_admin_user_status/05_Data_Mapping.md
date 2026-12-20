---
title: "Data Mapping"
order: 5
dd_id: "071"
api_name: "Khóa/mở khóa user Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_USER_STATUS` | `SELECT` | `users` |
| `query.py` | `UPDATE_ADMIN_USER_STATUS` | `UPDATE` | `users` |
| `query.py` | `REVOKE_ADMIN_USER_REFRESH_TOKENS` | `UPDATE` | `refresh_tokens` |

## SQL source excerpts

### `LOCK_ADMIN_USER_STATUS` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT status
FROM users
WHERE id = :user_id
FOR UPDATE
```

### `UPDATE_ADMIN_USER_STATUS` — UPDATE

Source: `query.py`; identified tables: `users`.

```sql
UPDATE users
SET
    status = :status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :user_id
RETURNING
    id,
    full_name,
    email,
    role,
    avatar_url,
    phone,
    status,
    created_at,
    updated_at
```

### `REVOKE_ADMIN_USER_REFRESH_TOKENS` — UPDATE

Source: `query.py`; identified tables: `refresh_tokens`.

```sql
UPDATE refresh_tokens
SET revoked_at = CURRENT_TIMESTAMP
WHERE user_id = :user_id
  AND revoked_at IS NULL
  AND expires_at > CURRENT_TIMESTAMP
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
