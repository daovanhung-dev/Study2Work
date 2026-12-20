---
title: "Định nghĩa table"
dd_id: "026"
api_name: "Lấy tài nguyên đính kèm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `CHECK_PUBLISHED_LESSON` | `SELECT` | `lessons`, `courses` |
| `query.py` | `CHECK_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_LESSON_RESOURCES` | `SELECT` | `resources` |

## Source references

- [`api_26_lessons_resources`](../../../app/modules/student/api_26_lessons_resources/)
- [`__init__.py`](../../../app/modules/student/api_26_lessons_resources/__init__.py), [`models.py`](../../../app/modules/student/api_26_lessons_resources/models.py), [`query.py`](../../../app/modules/student/api_26_lessons_resources/query.py), [`validate.py`](../../../app/modules/student/api_26_lessons_resources/validate.py), [`view.py`](../../../app/modules/student/api_26_lessons_resources/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
