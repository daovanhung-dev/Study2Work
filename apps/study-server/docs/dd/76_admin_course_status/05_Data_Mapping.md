---
title: "Data Mapping"
order: 5
dd_id: "076"
api_name: "Thay đổi trạng thái khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_COURSE_STATUS` | `SELECT` | `courses` |
| `query.py` | `UPDATE_ADMIN_COURSE_STATUS` | `UPDATE` | `courses` |
| `query.py` | `INSERT_ADMIN_COURSE_STATUS_AUDIT` | `INSERT` | `course_status_audit_logs` |

## SQL source excerpts

### `LOCK_ADMIN_COURSE_STATUS` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT status
FROM courses
WHERE id = :course_id
FOR UPDATE
```

### `UPDATE_ADMIN_COURSE_STATUS` — UPDATE

Source: `query.py`; identified tables: `courses`.

```sql
UPDATE courses
SET
    status = :status,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id, status
```

### `INSERT_ADMIN_COURSE_STATUS_AUDIT` — INSERT

Source: `query.py`; identified tables: `course_status_audit_logs`.

```sql
INSERT INTO course_status_audit_logs (
    course_id,
    actor_user_id,
    previous_status,
    new_status
)
VALUES (
    :course_id,
    :actor_user_id,
    :previous_status,
    :new_status
)
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
