---
title: "Định nghĩa table"
dd_id: "100"
api_name: "Xóa discussion theo policy"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_DISCUSSION_FOR_DELETE` | `SELECT` | `discussions` |
| `query.py` | `SOFT_DELETE_ADMIN_DISCUSSION` | `UPDATE` | `discussions` |
| `query.py` | `INSERT_ADMIN_DISCUSSION_DELETE_EVENT` | `INSERT` | `discussion_moderation_events` |

## Source references

- [`api_100_admin_discussions_delete`](../../../app/modules/admin/api_100_admin_discussions_delete/)
- [`__init__.py`](../../../app/modules/admin/api_100_admin_discussions_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_100_admin_discussions_delete/models.py), [`query.py`](../../../app/modules/admin/api_100_admin_discussions_delete/query.py), [`validate.py`](../../../app/modules/admin/api_100_admin_discussions_delete/validate.py), [`view.py`](../../../app/modules/admin/api_100_admin_discussions_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
