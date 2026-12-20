---
title: "Định nghĩa table"
dd_id: "008"
api_name: "Lấy thông tin khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_PUBLISHED_COURSE_DETAIL` | `SELECT` | `courses`, `users`, `categories` |

## Source references

- [`api_08_courses_detail`](../../../app/modules/guest/api_08_courses_detail/)
- [`__init__.py`](../../../app/modules/guest/api_08_courses_detail/__init__.py), [`models.py`](../../../app/modules/guest/api_08_courses_detail/models.py), [`query.py`](../../../app/modules/guest/api_08_courses_detail/query.py), [`validate.py`](../../../app/modules/guest/api_08_courses_detail/validate.py), [`view.py`](../../../app/modules/guest/api_08_courses_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
