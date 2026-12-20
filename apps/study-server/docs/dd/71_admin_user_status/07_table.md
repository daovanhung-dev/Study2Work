---
title: "Định nghĩa users update"
dd_id: "071"
api_name: "Khóa/mở khóa user Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa users update

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_USER_STATUS` | `SELECT` | `users` |
| `query.py` | `UPDATE_ADMIN_USER_STATUS` | `UPDATE` | `users` |
| `query.py` | `REVOKE_ADMIN_USER_REFRESH_TOKENS` | `UPDATE` | `refresh_tokens` |

## Source references

- [`api_71_admin_user_status`](../../../app/modules/admin/api_71_admin_user_status/)
- [`__init__.py`](../../../app/modules/admin/api_71_admin_user_status/__init__.py), [`models.py`](../../../app/modules/admin/api_71_admin_user_status/models.py), [`query.py`](../../../app/modules/admin/api_71_admin_user_status/query.py), [`validate.py`](../../../app/modules/admin/api_71_admin_user_status/validate.py), [`view.py`](../../../app/modules/admin/api_71_admin_user_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
