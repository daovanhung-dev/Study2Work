---
title: "Định nghĩa table"
dd_id: "009"
api_name: "Lấy chương/bài học public"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CHECK_PUBLISHED_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_PUBLISHED_LESSONS` | `SELECT` | `lessons` |

## Source references

- [`api_09_courses_curriculum`](../../../app/modules/guest/api_09_courses_curriculum/)
- [`__init__.py`](../../../app/modules/guest/api_09_courses_curriculum/__init__.py), [`models.py`](../../../app/modules/guest/api_09_courses_curriculum/models.py), [`query.py`](../../../app/modules/guest/api_09_courses_curriculum/query.py), [`validate.py`](../../../app/modules/guest/api_09_courses_curriculum/validate.py), [`view.py`](../../../app/modules/guest/api_09_courses_curriculum/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
