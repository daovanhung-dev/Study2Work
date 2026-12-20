---
title: "Data Mapping"
order: 5
dd_id: "079"
api_name: "Lấy chi tiết content và metadata review"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_CONTENT` | `SELECT` | `contents` |
| `query.py` | `FIND_ADMIN_LESSON_PREVIEW` | `SELECT` | `lessons`, `lesson_uploads`, `uploads` |

## SQL source excerpts

### `FIND_ADMIN_CONTENT` — SELECT

Source: `query.py`; identified tables: `contents`.

```sql
SELECT
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
FROM contents
WHERE id = :content_id
  AND deleted_at IS NULL
LIMIT 1
```

### `FIND_ADMIN_LESSON_PREVIEW` — SELECT

Source: `query.py`; identified tables: `lessons`, `lesson_uploads`, `uploads`.

```sql
SELECT
    lesson.id,
    lesson.course_id,
    lesson.name AS title,
    lesson.content,
    lesson.video_url,
    lesson.sort_order AS "order",
    lesson.status,
    upload.id AS asset_id,
    upload.file_name AS asset_name,
    upload.url AS asset_url,
    upload.content_type AS asset_content_type,
    upload.size_bytes AS asset_size_bytes,
    upload.status AS asset_status
FROM lessons AS lesson
LEFT JOIN lesson_uploads AS lesson_upload
    ON lesson_upload.lesson_id = lesson.id
LEFT JOIN uploads AS upload
    ON upload.id = lesson_upload.upload_id
WHERE lesson.id = :lecture_id
  AND lesson.course_id = :course_id
ORDER BY lesson_upload.asset_position ASC, upload.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `500`, `404`.
