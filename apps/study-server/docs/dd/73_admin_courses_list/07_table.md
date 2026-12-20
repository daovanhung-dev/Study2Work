---
title: "Định nghĩa table"
dd_id: "073"
api_name: "Lấy danh sách khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_COURSES` | `SELECT` | `courses`, `categories`, `users` |
| `query.py` | `LIST_ADMIN_COURSES` | `SELECT` | `courses`, `categories`, `users` |

## Source references

- [`api_73_admin_courses_list`](../../../app/modules/admin/api_73_admin_courses_list/)
- [`__init__.py`](../../../app/modules/admin/api_73_admin_courses_list/__init__.py), [`models.py`](../../../app/modules/admin/api_73_admin_courses_list/models.py), [`query.py`](../../../app/modules/admin/api_73_admin_courses_list/query.py), [`validate.py`](../../../app/modules/admin/api_73_admin_courses_list/validate.py), [`view.py`](../../../app/modules/admin/api_73_admin_courses_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
