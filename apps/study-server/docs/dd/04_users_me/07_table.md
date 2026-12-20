---
title: "Định nghĩa table"
dd_id: "004"
api_name: "Lấy hồ sơ người dùng hiện tại"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CURRENT_USER_PROFILE` | `SELECT` | `users` |

## Source references

- [`api_04_users_me`](../../../app/modules/student/api_04_users_me/)
- [`__init__.py`](../../../app/modules/student/api_04_users_me/__init__.py), [`models.py`](../../../app/modules/student/api_04_users_me/models.py), [`query.py`](../../../app/modules/student/api_04_users_me/query.py), [`view.py`](../../../app/modules/student/api_04_users_me/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
