---
title: "Định nghĩa table"
dd_id: "067"
api_name: "Lấy tiến độ Student"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_ACTIVE_STUDENT` | `SELECT` | `enrollments`, `courses`, `users` |
| `query.py` | `LIST_STUDENT_LESSON_PROGRESS` | `SELECT` | `enrollments`, `lessons`, `lesson_progress`, `course_students`, `courses`, `users`, `published_lessons`, `latest_progress` |

## Source references

- [`api_67_mentor_student_progress`](../../../app/modules/mentor/api_67_mentor_student_progress/)
- [`__init__.py`](../../../app/modules/mentor/api_67_mentor_student_progress/__init__.py), [`models.py`](../../../app/modules/mentor/api_67_mentor_student_progress/models.py), [`query.py`](../../../app/modules/mentor/api_67_mentor_student_progress/query.py), [`validate.py`](../../../app/modules/mentor/api_67_mentor_student_progress/validate.py), [`view.py`](../../../app/modules/mentor/api_67_mentor_student_progress/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
