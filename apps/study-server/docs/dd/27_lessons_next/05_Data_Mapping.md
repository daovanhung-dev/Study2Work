---
title: "Data Mapping"
order: 5
dd_id: "027"
api_name: "Tìm bài tiếp theo theo curriculum"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_CURRENT_LESSON` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_NEXT_LESSON` | `SELECT` | `lessons` |

## SQL source excerpts

### `FIND_CURRENT_LESSON` — SELECT

Source: `query.py`; identified tables: `lessons`, `courses`.

```sql
SELECT
    l.id,
    l.course_id,
    l.sort_order,
    l.status
FROM lessons AS l
JOIN courses AS c ON c.id = l.course_id
WHERE l.id = :lesson_id
  AND c.status = 'PUBLISHED'
LIMIT 1
```

### `FIND_NEXT_LESSON` — SELECT

Source: `query.py`; identified tables: `lessons`.

```sql
SELECT
    l.id,
    l.course_id,
    l.name AS title,
    l.content,
    l.video_url,
    l.sort_order AS "order",
    l.status
FROM lessons AS l
WHERE l.course_id = :course_id
  AND l.status = 'PUBLISHED'
  AND (
      l.sort_order > :current_sort_order
      OR (l.sort_order = :current_sort_order AND l.id > :current_lesson_id)
  )
ORDER BY l.sort_order ASC, l.id ASC
LIMIT 1
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
