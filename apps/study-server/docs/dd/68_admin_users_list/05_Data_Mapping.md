---
title: "Data Mapping"
order: 5
dd_id: "068"
api_name: "Lấy danh sách user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_USERS` | `SELECT` | `users` |
| `query.py` | `LIST_ADMIN_USERS` | `SELECT` | `users` |

## SQL source excerpts

### `COUNT_ADMIN_USERS` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT COUNT(*) AS total
FROM users AS u
WHERE (CAST(:role AS VARCHAR) IS NULL OR u.role = CAST(:role AS VARCHAR))
  AND (CAST(:status AS VARCHAR) IS NULL OR u.status = CAST(:status AS VARCHAR))
  AND (
      CAST(:keyword AS TEXT) IS NULL
      OR POSITION(CAST(:keyword AS TEXT) IN LOWER(u.full_name)) > 0
      OR POSITION(CAST(:keyword AS TEXT) IN LOWER(u.email)) > 0
  )
```

### `LIST_ADMIN_USERS` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT
    u.id,
    u.full_name,
    u.email,
    u.role,
    u.avatar_url,
    u.phone,
    u.status,
    u.created_at,
    u.updated_at
FROM users AS u
WHERE (CAST(:role AS VARCHAR) IS NULL OR u.role = CAST(:role AS VARCHAR))
  AND (CAST(:status AS VARCHAR) IS NULL OR u.status = CAST(:status AS VARCHAR))
  AND (
      CAST(:keyword AS TEXT) IS NULL
      OR POSITION(CAST(:keyword AS TEXT) IN LOWER(u.full_name)) > 0
      OR POSITION(CAST(:keyword AS TEXT) IN LOWER(u.email)) > 0
  )
ORDER BY u.id ASC
LIMIT :limit OFFSET :offset
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
