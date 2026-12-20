---
title: "Data Mapping"
order: 5
dd_id: "060"
api_name: "Gửi phản hồi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_SUPPORT_REQUEST_FOR_REPLY` | `SELECT` | `support_requests`, `courses`, `users`, `OF` |
| `query.py` | `FIND_REPLY_UPLOADS` | `SELECT` | `uploads` |
| `query.py` | `INSERT_MENTOR_SUPPORT_MESSAGE` | `INSERT` | `support_requests`, `courses`, `support_messages` |
| `query.py` | `INSERT_MENTOR_SUPPORT_MESSAGE_UPLOADS` | `INSERT` | `UNNEST`, `support_message_uploads` |

## SQL source excerpts

### `LOCK_MENTOR_SUPPORT_REQUEST_FOR_REPLY` — SELECT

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

### `FIND_REPLY_UPLOADS` — SELECT

Source: `query.py`; identified tables: `uploads`.

```sql
SELECT
    upload.id,
    upload.file_name AS name,
    upload.url,
    upload.content_type,
    upload.size_bytes,
    upload.status
FROM uploads AS upload
WHERE upload.id = ANY(CAST(:asset_ids AS BIGINT[]))
  AND upload.owner_id = :mentor_id
  AND upload.course_id = :course_id
  AND upload.purpose = 'LECTURE'
  AND upload.status = 'UPLOADED'
```

### `INSERT_MENTOR_SUPPORT_MESSAGE` — INSERT

Source: `query.py`; identified tables: `support_requests`, `courses`, `support_messages`.

```sql
INSERT INTO support_messages (request_id, author_id, content)
SELECT request.id, :mentor_id, :message
FROM support_requests AS request
JOIN courses AS course ON course.id = request.course_id
WHERE request.id = :request_id
  AND course.mentor_id = :mentor_id
RETURNING id, request_id, author_id, content, created_at
```

### `INSERT_MENTOR_SUPPORT_MESSAGE_UPLOADS` — INSERT

Source: `query.py`; identified tables: `UNNEST`, `support_message_uploads`.

```sql
INSERT INTO support_message_uploads (message_id, upload_id, asset_position)
SELECT :message_id, requested.upload_id, requested.ordinality - 1
FROM UNNEST(CAST(:asset_ids AS BIGINT[])) WITH ORDINALITY
    AS requested(upload_id, ordinality)
RETURNING upload_id, asset_position
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `422`, `500`, `404`, `403`.
