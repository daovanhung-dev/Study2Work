---
title: "Định nghĩa table"
dd_id: "038"
api_name: "Lấy achievement/badge nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ACHIEVEMENTS` | `SELECT` | `user_achievements` |
| `query.py` | `LIST_ACHIEVEMENTS` | `SELECT` | `user_achievements` |

## Source references

- [`api_38_users_me_achievements`](../../../app/modules/student/api_38_users_me_achievements/)
- [`__init__.py`](../../../app/modules/student/api_38_users_me_achievements/__init__.py), [`models.py`](../../../app/modules/student/api_38_users_me_achievements/models.py), [`query.py`](../../../app/modules/student/api_38_users_me_achievements/query.py), [`validate.py`](../../../app/modules/student/api_38_users_me_achievements/validate.py), [`view.py`](../../../app/modules/student/api_38_users_me_achievements/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
