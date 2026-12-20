---
title: "Định nghĩa table"
dd_id: "066"
api_name: "Lấy analytics tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `AGGREGATE_COURSE_ACTIVITY` | `SELECT` | `lesson_progress`, `activity_by_student_lesson`, `lessons`, `users`, `courses` |

## Source references

- [`api_66_mentor_course_analytics`](../../../app/modules/mentor/api_66_mentor_course_analytics/)
- [`__init__.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/__init__.py), [`models.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/models.py), [`query.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/query.py), [`validate.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/validate.py), [`view.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
