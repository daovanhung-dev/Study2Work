---
title: "Định nghĩa table"
dd_id: "020"
api_name: "Lấy danh sách khóa học đã đăng ký"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_USER_COURSES` | `SELECT` | `enrollments`, `courses` |
| `query.py` | `LIST_USER_COURSES` | `SELECT` | `enrollments`, `courses`, `categories` |

## Source references

- [`api_20_users_me_courses`](../../../app/modules/student/api_20_users_me_courses/)
- [`__init__.py`](../../../app/modules/student/api_20_users_me_courses/__init__.py), [`models.py`](../../../app/modules/student/api_20_users_me_courses/models.py), [`query.py`](../../../app/modules/student/api_20_users_me_courses/query.py), [`validate.py`](../../../app/modules/student/api_20_users_me_courses/validate.py), [`view.py`](../../../app/modules/student/api_20_users_me_courses/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
