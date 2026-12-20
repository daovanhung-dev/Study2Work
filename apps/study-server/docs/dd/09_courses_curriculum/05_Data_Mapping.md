---
title: "Data Mapping"
order: 5
dd_id: "009"
api_name: "Lấy chương/bài học public"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CHECK_PUBLISHED_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_PUBLISHED_LESSONS` | `SELECT` | `lessons` |

## SQL source excerpts

### `CHECK_PUBLISHED_COURSE` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT
    c.id,
    c.status
FROM courses AS c
WHERE c.id = :course_id AND c.status = :status
```

### `LIST_PUBLISHED_LESSONS` — SELECT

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
WHERE l.course_id = :course_id AND l.status = :status
ORDER BY l.sort_order ASC, l.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_RESOURCE_NOT_FOUND`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `404`, `500`.
