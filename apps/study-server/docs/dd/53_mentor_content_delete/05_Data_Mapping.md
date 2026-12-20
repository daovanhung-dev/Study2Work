---
title: "Data Mapping"
order: 5
dd_id: "053"
api_name: "Xóa nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_CONTENT` | `SELECT` | `contents`, `courses`, `OF` |
| `query.py` | `HAS_ACTIVE_CHILD_CONTENT` | `SELECT` | `contents` |
| `query.py` | `SOFT_DELETE_CONTENT` | `UPDATE` | `contents` |

## SQL source excerpts

### `LOCK_MENTOR_CONTENT` — SELECT

Source: `query.py`; identified tables: `contents`, `courses`, `OF`.

```sql
SELECT
    content.id,
    content.course_id,
    course.mentor_id,
    content.status
FROM contents AS content
JOIN courses AS course
    ON course.id = content.course_id
WHERE content.id = :content_id
  AND content.deleted_at IS NULL
LIMIT 1
FOR UPDATE OF content, course
```

### `HAS_ACTIVE_CHILD_CONTENT` — SELECT

Source: `query.py`; identified tables: `contents`.

```sql
SELECT EXISTS (
    SELECT 1
    FROM contents AS child
    WHERE child.course_id = :course_id
      AND child.parent_id = :content_id
      AND child.deleted_at IS NULL
) AS has_active_child
```

### `SOFT_DELETE_CONTENT` — UPDATE

Source: `query.py`; identified tables: `contents`.

```sql
UPDATE contents
SET deleted_at = CURRENT_TIMESTAMP
WHERE id = :content_id
  AND course_id = :course_id
  AND deleted_at IS NULL
RETURNING id, deleted_at
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_DELETED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_ACCESS_DENIED`, `DESIGN_VALIDATION_ERROR`.
- HTTP status literals trong response helper: `500`, `404`, `403`, `422`.
