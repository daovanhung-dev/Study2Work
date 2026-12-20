---
title: "Data Mapping"
order: 5
dd_id: "048"
api_name: "Tải lại lecture vừa tạo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_LECTURE` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_LECTURE_UPLOAD_ASSETS` | `SELECT` | `lesson_uploads`, `uploads` |

## SQL source excerpts

### `FIND_MENTOR_LECTURE` — SELECT

Source: `query.py`; identified tables: `lessons`, `courses`.

```sql
SELECT
    l.id,
    l.course_id,
    l.name,
    l.content,
    l.sort_order,
    l.status,
    c.id AS parent_course_id,
    c.mentor_id
FROM lessons AS l
LEFT JOIN courses AS c ON c.id = l.course_id
WHERE l.id = :lecture_id
  AND l.status IS DISTINCT FROM 'DELETED'
LIMIT 1
```

### `FIND_LECTURE_UPLOAD_ASSETS` — SELECT

Source: `query.py`; identified tables: `lesson_uploads`, `uploads`.

```sql
SELECT
    lesson_uploads.upload_id,
    uploads.id,
    uploads.file_name AS name,
    uploads.url,
    uploads.content_type,
    uploads.size_bytes,
    uploads.status
FROM lesson_uploads
LEFT JOIN uploads
    ON uploads.id = lesson_uploads.upload_id
   AND uploads.owner_id = :mentor_id
   AND uploads.purpose = 'LECTURE'
   AND uploads.course_id = :course_id
WHERE lesson_uploads.lesson_id = :lecture_id
ORDER BY lesson_uploads.asset_position ASC, lesson_uploads.upload_id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
