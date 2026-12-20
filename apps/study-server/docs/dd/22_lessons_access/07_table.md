---
title: "Định nghĩa table"
dd_id: "022"
api_name: "Kiểm tra quyền truy cập lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LESSON_BY_ID` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |

## Source references

- [`api_22_lessons_access`](../../../app/modules/student/api_22_lessons_access/)
- [`__init__.py`](../../../app/modules/student/api_22_lessons_access/__init__.py), [`models.py`](../../../app/modules/student/api_22_lessons_access/models.py), [`query.py`](../../../app/modules/student/api_22_lessons_access/query.py), [`validate.py`](../../../app/modules/student/api_22_lessons_access/validate.py), [`view.py`](../../../app/modules/student/api_22_lessons_access/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
