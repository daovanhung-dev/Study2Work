---
title: "Data Mapping"
order: 5
dd_id: "003"
api_name: "Xác thực thông tin đăng nhập"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOGIN_USER` | `SELECT` | `users` |
| `query.py` | `REFRESH_SESSION` | `SELECT` | `refresh_tokens`, `users` |
| `query.py` | `INSERT_REFRESH_TOKEN` | `INSERT` | `refresh_tokens` |
| `query.py` | `REVOKE_REFRESH_TOKEN` | `UPDATE` | `refresh_tokens` |

## SQL source excerpts

### `LOGIN_USER` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT
    id,
    full_name,
    email,
    password_hash,
    role,
    avatar_url,
    phone,
    status,
    created_at,
    updated_at
FROM users
WHERE email = :email
LIMIT 1
```

### `REFRESH_SESSION` — SELECT

Source: `query.py`; identified tables: `refresh_tokens`, `users`.

```sql
SELECT
    rt.id AS refresh_token_id,
    u.id,
    u.full_name,
    u.email,
    u.role,
    u.avatar_url,
    u.phone,
    u.status,
    u.created_at,
    u.updated_at
FROM refresh_tokens AS rt
JOIN users AS u ON u.id = rt.user_id
WHERE rt.token_hash = :token_hash
  AND rt.revoked_at IS NULL
  AND rt.expires_at > CURRENT_TIMESTAMP
LIMIT 1
```

### `INSERT_REFRESH_TOKEN` — INSERT

Source: `query.py`; identified tables: `refresh_tokens`.

```sql
INSERT INTO refresh_tokens (
    user_id,
    token_hash,
    expires_at,
    created_at
)
VALUES (
    :user_id,
    :token_hash,
    :expires_at,
    CURRENT_TIMESTAMP
)
RETURNING id
```

### `REVOKE_REFRESH_TOKEN` — UPDATE

Source: `query.py`; identified tables: `refresh_tokens`.

```sql
UPDATE refresh_tokens
SET revoked_at = CURRENT_TIMESTAMP
WHERE id = :refresh_token_id
  AND revoked_at IS NULL
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `422`, `500`, `401`, `403`.
