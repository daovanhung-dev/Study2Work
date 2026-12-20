---
title: "Data Mapping"
order: 5
dd_id: "038"
api_name: "Lấy achievement/badge nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ACHIEVEMENTS` | `SELECT` | `user_achievements` |
| `query.py` | `LIST_ACHIEVEMENTS` | `SELECT` | `user_achievements` |

## SQL source excerpts

### `COUNT_ACHIEVEMENTS` — SELECT

Source: `query.py`; identified tables: `user_achievements`.

```sql
SELECT COUNT(*) AS total FROM user_achievements
WHERE user_id = :user_id AND (CAST(:course_id AS BIGINT) IS NULL OR course_id = CAST(:course_id
    AS BIGINT))
```

### `LIST_ACHIEVEMENTS` — SELECT

Source: `query.py`; identified tables: `user_achievements`.

```sql
SELECT id, achievement_code AS code, title, awarded_at, course_id
FROM user_achievements
WHERE user_id = :user_id AND (CAST(:course_id AS BIGINT) IS NULL OR course_id = CAST(:course_id
    AS BIGINT))
ORDER BY awarded_at DESC, id DESC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `500`.
