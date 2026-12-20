---
title: "Định nghĩa table"
dd_id: "011"
api_name: "Lấy danh sách tài nguyên"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_PUBLISHED_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_COURSE_RESOURCES` | `SELECT` | `lessons`, `resources` |

## Source references

- [`api_11_courses_resources`](../../../app/modules/guest/api_11_courses_resources/)
- [`__init__.py`](../../../app/modules/guest/api_11_courses_resources/__init__.py), [`models.py`](../../../app/modules/guest/api_11_courses_resources/models.py), [`query.py`](../../../app/modules/guest/api_11_courses_resources/query.py), [`validate.py`](../../../app/modules/guest/api_11_courses_resources/validate.py), [`view.py`](../../../app/modules/guest/api_11_courses_resources/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
