---
title: "Định nghĩa table"
dd_id: "001"
api_name: "Tạo tài khoản mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `INSERT_USER` | `INSERT` | `users` |

## Source references

- [`api_01_auth_register`](../../../app/modules/guest/api_01_auth_register/)
- [`__init__.py`](../../../app/modules/guest/api_01_auth_register/__init__.py), [`models.py`](../../../app/modules/guest/api_01_auth_register/models.py), [`query.py`](../../../app/modules/guest/api_01_auth_register/query.py), [`validate.py`](../../../app/modules/guest/api_01_auth_register/validate.py), [`view.py`](../../../app/modules/guest/api_01_auth_register/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
