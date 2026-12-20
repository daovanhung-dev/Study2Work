---
title: "Định nghĩa table"
dd_id: "068"
api_name: "Lấy danh sách user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_USERS` | `SELECT` | `users` |
| `query.py` | `LIST_ADMIN_USERS` | `SELECT` | `users` |

## Source references

- [`api_68_admin_users_list`](../../../app/modules/admin/api_68_admin_users_list/)
- [`__init__.py`](../../../app/modules/admin/api_68_admin_users_list/__init__.py), [`models.py`](../../../app/modules/admin/api_68_admin_users_list/models.py), [`query.py`](../../../app/modules/admin/api_68_admin_users_list/query.py), [`validate.py`](../../../app/modules/admin/api_68_admin_users_list/validate.py), [`view.py`](../../../app/modules/admin/api_68_admin_users_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
