---
title: "Định nghĩa table"
dd_id: "037"
api_name: "Lấy tiến độ chi tiết course"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COURSE_PROGRESS` | `SELECT` | `lessons`, `lesson_progress`, `quizzes`, `quiz_attempts`, `assignments`, `assignment_submissions`, `courses`, `enrollments` |
| `query.py` | `LESSON_CHECKPOINTS` | `SELECT` | `lessons`, `enrollments`, `courses`, `lesson_progress` |

## Source references

- [`api_37_users_me_progress_course`](../../../app/modules/student/api_37_users_me_progress_course/)
- [`__init__.py`](../../../app/modules/student/api_37_users_me_progress_course/__init__.py), [`models.py`](../../../app/modules/student/api_37_users_me_progress_course/models.py), [`query.py`](../../../app/modules/student/api_37_users_me_progress_course/query.py), [`validate.py`](../../../app/modules/student/api_37_users_me_progress_course/validate.py), [`view.py`](../../../app/modules/student/api_37_users_me_progress_course/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
