---
title: "Data Mapping"
order: 5
dd_id: "047"
api_name: "Tạo lecture"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LECTURE_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_LECTURE_ASSETS` | `SELECT` | `uploads` |
| `query.py` | `INSERT_LECTURE` | `INSERT` | `lessons` |
| `query.py` | `NEXT_ROOT_CONTENT_ORDER` | `SELECT` | `contents` |
| `query.py` | `INSERT_LECTURE_CONTENT` | `INSERT` | `contents` |
| `query.py` | `INSERT_LECTURE_ASSET_LINKS` | `INSERT` | `UNNEST`, `lesson_uploads` |

## SQL source excerpts

### `FIND_LECTURE_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT id, mentor_id, status
FROM courses
WHERE id = :course_id
LIMIT 1
FOR UPDATE
```

### `FIND_LECTURE_ASSETS` — SELECT

Source: `query.py`; identified tables: `uploads`.

```sql
SELECT id, file_name AS name, url, content_type, size_bytes, status
FROM uploads
WHERE id = ANY(CAST(:asset_ids AS BIGINT[]))
  AND owner_id = :mentor_id
  AND purpose = 'LECTURE'
  AND course_id = :course_id
```

### `INSERT_LECTURE` — INSERT

Source: `query.py`; identified tables: `lessons`.

```sql
INSERT INTO lessons (
    course_id,
    name,
    content,
    video_url,
    sort_order,
    status,
    created_at,
    updated_at
)
VALUES (
    :course_id,
    :title,
    :content,
    :video_url,
    :order,
    'PENDING_REVIEW',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
RETURNING id, course_id, name, content, video_url, sort_order, status
```

### `NEXT_ROOT_CONTENT_ORDER` — SELECT

Source: `query.py`; identified tables: `contents`.

```sql
SELECT GREATEST(COALESCE(MAX(content_order::BIGINT) + 1, 0), 0) AS next_order
FROM contents
WHERE course_id = :course_id
  AND parent_id IS NULL
  AND deleted_at IS NULL
```

### `INSERT_LECTURE_CONTENT` — INSERT

Source: `query.py`; identified tables: `contents`.

```sql
INSERT INTO contents (
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order
)
VALUES (
    :course_id,
    'LESSON',
    :title,
    CAST(:payload AS JSONB),
    'PENDING_REVIEW',
    NULL,
    :content_order
)
RETURNING
    id,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order AS "order"
```

### `INSERT_LECTURE_ASSET_LINKS` — INSERT

Source: `query.py`; identified tables: `UNNEST`, `lesson_uploads`.

```sql
INSERT INTO lesson_uploads (lesson_id, upload_id, asset_position)
SELECT :lecture_id, requested.upload_id, requested.ordinality - 1
FROM UNNEST(CAST(:asset_ids AS BIGINT[])) WITH ORDINALITY
    AS requested(upload_id, ordinality)
RETURNING upload_id
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_CREATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `422`, `500`, `404`, `403`.
