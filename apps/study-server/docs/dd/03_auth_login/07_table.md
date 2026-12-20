---
title: "Định nghĩa table"
dd_id: "003"
api_name: "Xác thực thông tin đăng nhập"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOGIN_USER` | `SELECT` | `users` |
| `query.py` | `REFRESH_SESSION` | `SELECT` | `refresh_tokens`, `users` |
| `query.py` | `INSERT_REFRESH_TOKEN` | `INSERT` | `refresh_tokens` |
| `query.py` | `REVOKE_REFRESH_TOKEN` | `UPDATE` | `refresh_tokens` |

## Source references

- [`api_03_auth_login`](../../../app/modules/guest/api_03_auth_login/)
- [`__init__.py`](../../../app/modules/guest/api_03_auth_login/__init__.py), [`models.py`](../../../app/modules/guest/api_03_auth_login/models.py), [`query.py`](../../../app/modules/guest/api_03_auth_login/query.py), [`validate.py`](../../../app/modules/guest/api_03_auth_login/validate.py), [`view.py`](../../../app/modules/guest/api_03_auth_login/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
