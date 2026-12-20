---
title: "Data Mapping"
order: 5
dd_id: "084"
api_name: "Cập nhật lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_ADMIN_LESSON_METADATA` | `UPDATE` | `lessons` |

## SQL source excerpts

### `UPDATE_ADMIN_LESSON_METADATA` — UPDATE

Source: `query.py`; identified tables: `lessons`.

```sql
UPDATE lessons AS l
SET
    name = :title,
    content = :content,
    video_url = :video_url,
    sort_order = :order,
    updated_at = CURRENT_TIMESTAMP
WHERE l.id = :lesson_id
  AND l.status IS DISTINCT FROM 'DELETED'
RETURNING
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS "order",
    l.status
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_UPDATED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`, `DESIGN_RESOURCE_NOT_FOUND`.
- HTTP status literals trong response helper: `422`, `500`, `404`.
