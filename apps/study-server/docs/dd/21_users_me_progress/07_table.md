---
title: "Định nghĩa table"
dd_id: "021"
api_name: "Lấy tiến độ tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_CURRENT_USER_PROFILE` | `SELECT` | `users` |
| `query.py` | `ENROLLED_COURSES` | `SELECT` | `courses`, `enrollments` |

## Source references

- [`api_21_users_me_progress`](../../../app/modules/student/api_21_users_me_progress/)
- [`__init__.py`](../../../app/modules/student/api_21_users_me_progress/__init__.py), [`models.py`](../../../app/modules/student/api_21_users_me_progress/models.py), [`query.py`](../../../app/modules/student/api_21_users_me_progress/query.py), [`validate.py`](../../../app/modules/student/api_21_users_me_progress/validate.py), [`view.py`](../../../app/modules/student/api_21_users_me_progress/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
