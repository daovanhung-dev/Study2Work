---
title: "Data Mapping"
order: 5
dd_id: "014"
api_name: "Cập nhật hồ sơ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_CURRENT_USER_PROFILE` | `UPDATE` | `users` |

## SQL source excerpts

### `UPDATE_CURRENT_USER_PROFILE` — UPDATE

Source: `query.py`; identified tables: `users`.

```sql
UPDATE users
SET
    full_name = :full_name,
    phone = :phone,
    avatar_url = :avatar_url,
    bio = CASE WHEN :update_bio THEN :bio ELSE bio END,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :user_id AND role = 'STUDENT' AND status = 'ACTIVE'
RETURNING
    id,
    full_name,
    email,
    role,
    avatar_url,
    phone,
    bio,
    status,
    created_at,
    updated_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_AUTHENTICATION_REQUIRED`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `401`, `500`.
