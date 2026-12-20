---
title: "Data Mapping"
order: 5
dd_id: "035"
api_name: "Tạo/nộp submission"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ASSIGNMENT` | `SELECT` | `assignments` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_SUBMISSION_UPLOAD` | `SELECT` | `uploads` |
| `query.py` | `INSERT_SUBMISSION` | `INSERT` | `assignment_submissions` |

## SQL source excerpts

### `FIND_ASSIGNMENT` — SELECT

Source: `query.py`; identified tables: `assignments`.

```sql
SELECT a.id, a.course_id, a.due_at
FROM assignments a
WHERE a.id = :assignment_id
LIMIT 1
```

### `FIND_ACTIVE_ENROLLMENT` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT id FROM enrollments
WHERE user_id = :user_id AND course_id = :course_id AND status = 'ACTIVE'
LIMIT 1
```

### `FIND_SUBMISSION_UPLOAD` — SELECT

Source: `query.py`; identified tables: `uploads`.

```sql
SELECT id, file_name AS name, url, content_type, size_bytes, status
FROM uploads
WHERE id = :upload_id AND owner_id = :user_id
  AND purpose = 'SUBMISSION' AND course_id = :course_id AND status = 'UPLOADED'
LIMIT 1
```

### `INSERT_SUBMISSION` — INSERT

Source: `query.py`; identified tables: `assignment_submissions`.

```sql
INSERT INTO assignment_submissions (
    assignment_id, user_id, content, file_url, submitted_at, status
)
VALUES (:assignment_id, :user_id, :content, :file_url, CURRENT_TIMESTAMP, 'SUBMITTED')
RETURNING id, assignment_id, user_id, content, status, submitted_at, score, feedback
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_STATE_CONFLICT`.
- HTTP status literals trong response helper: `422`, `500`, `404`, `403`, `409`.
