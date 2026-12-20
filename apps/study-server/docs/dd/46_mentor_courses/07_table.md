---
title: "Định nghĩa table"
dd_id: "046"
api_name: "Lấy course Mentor được quản lý"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_MENTOR_COURSES` | `SELECT` | `courses`, `users` |
| `query.py` | `COUNT_MENTOR_COURSES_BY_STATUS` | `SELECT` | `courses`, `users` |
| `query.py` | `LIST_MENTOR_COURSES` | `SELECT` | `courses`, `users`, `categories` |
| `query.py` | `LIST_MENTOR_COURSES_BY_STATUS` | `SELECT` | `courses`, `users`, `categories` |

## Source references

- [`api_46_mentor_courses`](../../../app/modules/mentor/api_46_mentor_courses/)
- [`__init__.py`](../../../app/modules/mentor/api_46_mentor_courses/__init__.py), [`models.py`](../../../app/modules/mentor/api_46_mentor_courses/models.py), [`query.py`](../../../app/modules/mentor/api_46_mentor_courses/query.py), [`validate.py`](../../../app/modules/mentor/api_46_mentor_courses/validate.py), [`view.py`](../../../app/modules/mentor/api_46_mentor_courses/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
