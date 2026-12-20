---
title: "Data Mapping"
order: 5
dd_id: "059"
api_name: "Lấy nội dung request/thread"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_SUPPORT_REQUEST` | `SELECT` | `support_requests`, `courses`, `users` |
| `query.py` | `LIST_MENTOR_SUPPORT_REQUEST_MESSAGES` | `SELECT` | `support_requests`, `courses`, `support_messages`, `users`, `support_message_uploads`, `uploads` |

## SQL source excerpts

### `FIND_MENTOR_SUPPORT_REQUEST` — SELECT

Source: `query.py`; identified tables: `support_requests`, `courses`, `users`.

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
```

### `LIST_MENTOR_SUPPORT_REQUEST_MESSAGES` — SELECT

Source: `query.py`; identified tables: `support_requests`, `courses`, `support_messages`, `users`, `support_message_uploads`, `uploads`.

```sql
SELECT
    request.id AS request_id,
    request.course_id,
    course.id AS parent_course_id,
    course.mentor_id,
    message.id AS message_id,
    message.author_id,
    author.id AS author_user_id,
    author.role AS author_role,
    author.full_name AS author_full_name,
    author.avatar_url AS author_avatar_url,
    message.content,
    message.created_at AS message_created_at,
    message_upload.upload_id AS linked_upload_id,
    upload.id AS attachment_id,
    upload.file_name AS attachment_name,
    upload.url AS attachment_url,
    upload.content_type AS attachment_content_type,
    upload.size_bytes AS attachment_size_bytes,
    upload.status AS attachment_status
FROM support_requests AS request
LEFT JOIN courses AS course ON course.id = request.course_id
LEFT JOIN support_messages AS message ON message.request_id = request.id
LEFT JOIN users AS author ON author.id = message.author_id
LEFT JOIN support_message_uploads AS message_upload
    ON message_upload.message_id = message.id
LEFT JOIN uploads AS upload
    ON upload.id = message_upload.upload_id
   AND upload.owner_id = message.author_id
   AND upload.course_id = request.course_id
   AND upload.purpose = CASE author.role
       WHEN 'STUDENT' THEN 'SUBMISSION'
       WHEN 'MENTOR' THEN 'LECTURE'
       ELSE NULL
   END
   AND upload.status = 'UPLOADED'
WHERE request.id = :request_id
  AND course.mentor_id = :mentor_id
ORDER BY
    message.created_at ASC NULLS FIRST,
    message.id ASC NULLS FIRST,
    message_upload.asset_position ASC NULLS FIRST
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
