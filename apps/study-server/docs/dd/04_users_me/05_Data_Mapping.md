---
title: "Data Mapping"
order: 5
dd_id: "004"
api_name: "Lấy hồ sơ người dùng hiện tại"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CURRENT_USER_PROFILE` | `SELECT` | `users` |

## SQL source excerpts

### `CURRENT_USER_PROFILE` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT
    u.id,
    u.full_name,
    u.email,
    u.role,
    u.avatar_url,
    u.phone,
    u.bio,
    u.status,
    u.created_at,
    u.updated_at
FROM users AS u
WHERE u.id = :user_id
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `401`, `500`, `403`.
