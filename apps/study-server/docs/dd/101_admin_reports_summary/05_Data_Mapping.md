---
title: "Data Mapping"
order: 5
dd_id: "101"
api_name: "Lấy KPI tổng quan"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_REPORT_USERS` | `SELECT` | `users` |
| `query.py` | `COUNT_ADMIN_REPORT_COURSES` | `SELECT` | `courses` |
| `query.py` | `COUNT_ADMIN_REPORT_ENROLLMENTS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_ADMIN_REPORT_DISCUSSIONS` | `SELECT` | `discussions` |

## SQL source excerpts

### `COUNT_ADMIN_REPORT_USERS` — SELECT

Source: `query.py`; identified tables: `users`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM users
WHERE DATE(created_at) BETWEEN :from_date AND :to_date
```

### `COUNT_ADMIN_REPORT_COURSES` — SELECT

Source: `query.py`; identified tables: `courses`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM courses
WHERE DATE(created_at) BETWEEN :from_date AND :to_date
```

### `COUNT_ADMIN_REPORT_ENROLLMENTS` — SELECT

Source: `query.py`; identified tables: `enrollments`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM enrollments
WHERE DATE(enrolled_at) BETWEEN :from_date AND :to_date
```

### `COUNT_ADMIN_REPORT_DISCUSSIONS` — SELECT

Source: `query.py`; identified tables: `discussions`.

```sql
SELECT COUNT(*)::BIGINT AS total
FROM discussions
WHERE DATE(created_at) BETWEEN :from_date AND :to_date
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `422`, `500`.
