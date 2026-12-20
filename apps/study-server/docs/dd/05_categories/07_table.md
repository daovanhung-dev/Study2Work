---
title: "Định nghĩa table"
dd_id: "005"
api_name: "Nạp danh mục cho bộ lọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ACTIVE_CATEGORIES` | `SELECT` | `categories` |

## Source references

- [`api_05_categories`](../../../app/modules/guest/api_05_categories/)
- [`__init__.py`](../../../app/modules/guest/api_05_categories/__init__.py), [`models.py`](../../../app/modules/guest/api_05_categories/models.py), [`query.py`](../../../app/modules/guest/api_05_categories/query.py), [`validate.py`](../../../app/modules/guest/api_05_categories/validate.py), [`view.py`](../../../app/modules/guest/api_05_categories/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
