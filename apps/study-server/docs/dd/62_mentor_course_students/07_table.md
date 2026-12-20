---
title: "Định nghĩa table"
dd_id: "062"
api_name: "Lấy tập người nhận"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_ACTIVE_COURSE_STUDENTS` | `SELECT` | `courses`, `enrollments`, `users` |

## Source references

- [`api_62_mentor_course_students`](../../../app/modules/mentor/api_62_mentor_course_students/)
- [`__init__.py`](../../../app/modules/mentor/api_62_mentor_course_students/__init__.py), [`models.py`](../../../app/modules/mentor/api_62_mentor_course_students/models.py), [`query.py`](../../../app/modules/mentor/api_62_mentor_course_students/query.py), [`validate.py`](../../../app/modules/mentor/api_62_mentor_course_students/validate.py), [`view.py`](../../../app/modules/mentor/api_62_mentor_course_students/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
