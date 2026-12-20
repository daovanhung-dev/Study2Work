---
title: "Định nghĩa table"
dd_id: "072"
api_name: "Xóa user theo policy AC-31"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `SOFT_DELETE_ADMIN_USER` | `UPDATE` | `users` |

## Source references

- [`api_72_admin_user_delete`](../../../app/modules/admin/api_72_admin_user_delete/)
- [`__init__.py`](../../../app/modules/admin/api_72_admin_user_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_72_admin_user_delete/models.py), [`query.py`](../../../app/modules/admin/api_72_admin_user_delete/query.py), [`validate.py`](../../../app/modules/admin/api_72_admin_user_delete/validate.py), [`view.py`](../../../app/modules/admin/api_72_admin_user_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
