---
title: "Data Mapping"
order: 5
dd_id: "051"
api_name: "Cập nhật nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_CONTENT` | `SELECT` | `contents`, `courses`, `OF` |
| `query.py` | `ARCHIVE_CONTENT_VERSION` | `INSERT` | `content_versions` |
| `query.py` | `UPDATE_CONTENT` | `UPDATE` | `contents` |

## SQL source excerpts

### `LOCK_MENTOR_CONTENT` — SELECT

Source: `query.py`; identified tables: `contents`, `courses`, `OF`.

```sql
SELECT
    content.id,
    content.course_id,
    course.mentor_id,
    content.content_type,
    content.title,
    content.payload,
    content.status,
    content.parent_id,
    content.content_order AS "order"
FROM contents AS content
JOIN courses AS course
    ON course.id = content.course_id
WHERE content.id = :content_id
  AND content.deleted_at IS NULL
LIMIT 1
FOR UPDATE OF content, course
```

### `ARCHIVE_CONTENT_VERSION` — INSERT

Source: `query.py`; identified tables: `content_versions`.

```sql
INSERT INTO content_versions (
    content_id,
    version_no,
    course_id,
    content_type,
    title,
    payload,
    status,
    parent_id,
    content_order,
    archived_by
)
SELECT
    :content_id,
    COALESCE(MAX(version_no), 0) + 1,
    :course_id,
    :content_type,
    :title,
    CAST(:payload AS JSONB),
    :status,
    :parent_id,
    :content_order,
    :archived_by
FROM content_versions
WHERE content_id = :content_id
RETURNING version_no
```

### `UPDATE_CONTENT` — UPDATE

Source: `query.py`; identified tables: `contents`.

```sql
UPDATE contents
SET
    content_type = :content_type,
    title = :title,
    payload = CAST(:payload AS JSONB),
    status = 'PENDING_REVIEW'
WHERE id = :content_id
  AND deleted_at IS NULL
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

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`.
- HTTP status literals trong response helper: `500`, `404`, `403`.
