---
title: "Data Mapping"
order: 5
dd_id: "061"
api_name: "Đóng yêu cầu hỗ trợ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_SUPPORT_REQUEST_FOR_RESOLVE` | `SELECT` | `support_requests`, `courses`, `users`, `OF` |
| `query.py` | `UPDATE_MENTOR_SUPPORT_REQUEST_RESOLVED` | `UPDATE` | `courses`, `support_requests` |

## SQL source excerpts

### `LOCK_MENTOR_SUPPORT_REQUEST_FOR_RESOLVE` — SELECT

Source: `query.py`; identified tables: `support_requests`, `courses`, `users`, `OF`.

```sql
SELECT
    request.id,
    request.course_id,
    course.id AS parent_course_id,
    course.mentor_id,
    request.student_id,
    request.status,
    request.created_at,
    request.resolved_at,
    student.id AS student_user_id,
    student.full_name AS student_full_name,
    student.avatar_url AS student_avatar_url
FROM support_requests AS request
LEFT JOIN courses AS course ON course.id = request.course_id
LEFT JOIN users AS student ON student.id = request.student_id
WHERE request.id = :request_id
LIMIT 1
FOR UPDATE OF request
```

### `UPDATE_MENTOR_SUPPORT_REQUEST_RESOLVED` — UPDATE

Source: `query.py`; identified tables: `courses`, `support_requests`.

```sql
UPDATE support_requests AS request
SET status = 'RESOLVED',
    resolved_at = COALESCE(request.resolved_at, CURRENT_TIMESTAMP)
FROM courses AS course
WHERE request.id = :request_id
  AND course.id = request.course_id
  AND course.mentor_id = :mentor_id
  AND request.status IN ('OPEN', 'IN_PROGRESS', 'WAITING_LEARNER')
RETURNING request.id, request.status, request.resolved_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `422`, `500`, `404`, `403`.
