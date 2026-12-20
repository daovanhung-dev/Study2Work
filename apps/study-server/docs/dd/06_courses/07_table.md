---
title: "Định nghĩa table"
dd_id: "006"
api_name: "Lấy danh sách khóa học public"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LIST_PUBLISHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |
| `query.py` | `COUNT_PUBLISHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |

## Source references

- [`api_06_courses`](../../../app/modules/guest/api_06_courses/)
- [`__init__.py`](../../../app/modules/guest/api_06_courses/__init__.py), [`models.py`](../../../app/modules/guest/api_06_courses/models.py), [`query.py`](../../../app/modules/guest/api_06_courses/query.py), [`validate.py`](../../../app/modules/guest/api_06_courses/validate.py), [`view.py`](../../../app/modules/guest/api_06_courses/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
