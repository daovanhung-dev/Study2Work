---
title: "Định nghĩa table"
dd_id: "023"
api_name: "Khởi tạo/lưu lần bắt đầu học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_LESSON_BY_ID` | `SELECT` | `lessons` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `UPSERT_LESSON_PROGRESS` | `INSERT` | `lesson_progress`, `SET` |

## Source references

- [`api_23_lessons_start`](../../../app/modules/student/api_23_lessons_start/)
- [`__init__.py`](../../../app/modules/student/api_23_lessons_start/__init__.py), [`models.py`](../../../app/modules/student/api_23_lessons_start/models.py), [`query.py`](../../../app/modules/student/api_23_lessons_start/query.py), [`validate.py`](../../../app/modules/student/api_23_lessons_start/validate.py), [`view.py`](../../../app/modules/student/api_23_lessons_start/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
