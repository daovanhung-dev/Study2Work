---
title: "Data Mapping"
order: 5
dd_id: "033"
api_name: "Lấy đề bài/rule/deadline"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ASSIGNMENT_BY_ID` | `SELECT` | `assignments` |

## SQL source excerpts

### `ASSIGNMENT_BY_ID` — SELECT

Source: `query.py`; identified tables: `assignments`.

```sql
SELECT
    a.id,
    a.course_id,
    a.name AS title,
    a.description,
    a.due_at,
    a.max_score
FROM assignments AS a
WHERE a.id = :assignment_id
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
