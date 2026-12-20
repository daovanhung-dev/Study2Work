---
title: "Table Mapping"
dd_id: "098"
api_name: "Lấy đầy đủ thread + report detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Table Mapping

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_DISCUSSION_DETAIL` | `SELECT` | `discussions`, `users` |
| `query.py` | `LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS` | `SELECT` | `discussions`, `users` |

## Source references

- [`api_98_admin_discussions_detail`](../../../app/modules/admin/api_98_admin_discussions_detail/)
- [`__init__.py`](../../../app/modules/admin/api_98_admin_discussions_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_98_admin_discussions_detail/models.py), [`query.py`](../../../app/modules/admin/api_98_admin_discussions_detail/query.py), [`validate.py`](../../../app/modules/admin/api_98_admin_discussions_detail/validate.py), [`view.py`](../../../app/modules/admin/api_98_admin_discussions_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
