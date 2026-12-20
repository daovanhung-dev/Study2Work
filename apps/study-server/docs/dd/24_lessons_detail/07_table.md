---
title: "Định nghĩa table"
dd_id: "024"
api_name: "Nạp nội dung bài học / Lấy nội dung chính"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_PERSONAL_PROGRESS` | `SELECT` | `lesson_progress` |
| `query.py` | `FIND_LESSON_AND_COURSE_STATUS` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |

## Source references

- [`api_24_lessons_detail`](../../../app/modules/student/api_24_lessons_detail/)
- [`__init__.py`](../../../app/modules/student/api_24_lessons_detail/__init__.py), [`models.py`](../../../app/modules/student/api_24_lessons_detail/models.py), [`query.py`](../../../app/modules/student/api_24_lessons_detail/query.py), [`validate.py`](../../../app/modules/student/api_24_lessons_detail/validate.py), [`view.py`](../../../app/modules/student/api_24_lessons_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
