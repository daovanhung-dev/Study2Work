---
title: "Data Mapping"
order: 5
dd_id: "075"
api_name: "Cập nhật metadata khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_ADMIN_COURSE_METADATA` | `UPDATE` | `courses` |
| `query.py` | `SELECT_ACTIVE_ADMIN_COURSE_CATEGORY` | `SELECT` | `categories` |

## SQL source excerpts

### `UPDATE_ADMIN_COURSE_METADATA` — UPDATE

Source: `query.py`; identified tables: `courses`.

```sql
UPDATE courses
SET
    name = :title,
    description = :description,
    thumbnail_url = :thumbnail_url,
    category_id = CASE WHEN :category_supplied THEN :category_id ELSE category_id END,
    updated_at = CURRENT_TIMESTAMP
WHERE id = :course_id
RETURNING id
```

### `SELECT_ACTIVE_ADMIN_COURSE_CATEGORY` — SELECT

Source: `query.py`; identified tables: `categories`.

```sql
SELECT id
FROM categories
WHERE id = :category_id
  AND status = 'ACTIVE'
  AND locale = 'vi-VN'
  AND slug IN ({category_slugs})
FOR SHARE
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
