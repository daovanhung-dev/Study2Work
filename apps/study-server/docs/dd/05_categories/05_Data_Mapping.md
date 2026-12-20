---
title: "Data Mapping"
order: 5
dd_id: "005"
api_name: "Nạp danh mục cho bộ lọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Data Mapping

## SQL statements trong module

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ACTIVE_CATEGORIES` | `SELECT` | `categories` |

## SQL source excerpts

### `ACTIVE_CATEGORIES` — SELECT

Source: `query.py`; identified tables: `categories`.

```sql
SELECT
    category.id,
    category.name,
    category.slug,
    category.description
FROM (
    SELECT DISTINCT ON (c.slug) c.id, c.name, c.slug, c.description
    FROM categories AS c
    WHERE c.status = :status
      AND c.locale = :locale
      AND c.slug IN ({category_slugs})
    ORDER BY c.slug, c.id ASC
) AS category
ORDER BY {category_order}, category.id ASC
```

## Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại [Overview](./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

## Response codes trích từ module

- Success business codes: `DESIGN_RESOURCE_RETRIEVED`.
- Error business codes: `DESIGN_INTERNAL_ERROR`.
- HTTP status literals trong response helper: `500`.
