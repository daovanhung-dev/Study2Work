---
title: "Định nghĩa table"
dd_id: "065"
api_name: "Lấy tiến độ toàn lớp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_ACTIVE_STUDENT_PROGRESS` | `SELECT` | `enrollments`, `lessons`, `lesson_progress`, `course_students`, `published_lessons`, `courses`, `users`, `latest_progress`, `lesson_total`, `progress_by_student` |

## Source references

- [`api_65_mentor_course_progress`](../../../app/modules/mentor/api_65_mentor_course_progress/)
- [`__init__.py`](../../../app/modules/mentor/api_65_mentor_course_progress/__init__.py), [`models.py`](../../../app/modules/mentor/api_65_mentor_course_progress/models.py), [`query.py`](../../../app/modules/mentor/api_65_mentor_course_progress/query.py), [`validate.py`](../../../app/modules/mentor/api_65_mentor_course_progress/validate.py), [`view.py`](../../../app/modules/mentor/api_65_mentor_course_progress/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
