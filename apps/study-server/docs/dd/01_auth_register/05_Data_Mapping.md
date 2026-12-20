---
title: "Data Mapping"
order: 5
dd_id: "001"
api_name: "Tạo tài khoản mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CHECK_DUPLICATE` | `SELECT` | `users` |
| `query.py` | `INSERT_USER` | `INSERT` | `users` |

## SQL source excerpts

### `CHECK_DUPLICATE` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT id FROM users WHERE email = :email
```

### `INSERT_USER` — INSERT

Source: `query.py`; identified tables: `users`.

```sql
INSERT INTO users (
    full_name,
    email,
    password_hash,
    role,
    avatar_url,
    phone,
    created_at,
    updated_at
)
VALUES (
    :full_name,
    :email,
    :password_hash,
    'STUDENT',
    NULL,
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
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

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_STATE_CONFLICT`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `409`, `500`.
