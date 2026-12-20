---
title: "Data Mapping"
order: 5
dd_id: "034"
api_name: "Upload file"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ACTIVE_STUDENT_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_MENTOR_OWNED_COURSE` | `SELECT` | `courses` |
| `query.py` | `INSERT_UPLOAD_ASSET` | `INSERT` | `uploads` |

## SQL source excerpts

### `FIND_ACTIVE_STUDENT_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT e.id
FROM enrollments AS e
WHERE e.user_id = :student_id
  AND e.course_id = :course_id
  AND e.status = 'ACTIVE'
LIMIT 1
```

### `FIND_MENTOR_OWNED_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT c.id
FROM courses AS c
WHERE c.id = :course_id
  AND c.mentor_id = :mentor_id
LIMIT 1
```

### `INSERT_UPLOAD_ASSET` — INSERT

Source: `query.py`; identified tables: `uploads`.

```sql
INSERT INTO uploads (
    owner_id,
    purpose,
    course_id,
    storage_key,
    file_name,
    url,
    content_type,
    size_bytes,
    status
)
VALUES (
    :owner_id,
    :purpose,
    :course_id,
    :storage_key,
    :file_name,
    :url,
    :content_type,
    :size_bytes,
    'UPLOADED'
)
RETURNING id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_ACCESS_DENIED`, `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_DEPENDENCY_UNAVAILABLE`.
- HTTP status literals trong response helper: `403`, `422`, `500`, `503`.
