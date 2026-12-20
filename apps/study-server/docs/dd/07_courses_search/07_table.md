---
title: "Định nghĩa table"
dd_id: "007"
api_name: "Tìm khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LIST_SEARCHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |
| `query.py` | `COUNT_SEARCHED_COURSES` | `SELECT` | `courses`, `categories`, `users` |

## Source references

- [`api_07_courses_search`](../../../app/modules/guest/api_07_courses_search/)
- [`__init__.py`](../../../app/modules/guest/api_07_courses_search/__init__.py), [`models.py`](../../../app/modules/guest/api_07_courses_search/models.py), [`query.py`](../../../app/modules/guest/api_07_courses_search/query.py), [`validate.py`](../../../app/modules/guest/api_07_courses_search/validate.py), [`view.py`](../../../app/modules/guest/api_07_courses_search/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
