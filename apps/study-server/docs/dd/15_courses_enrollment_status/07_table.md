---
title: "Định nghĩa table"
dd_id: "015"
api_name: "Kiểm tra trạng thái enrollment"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_COURSE` | `SELECT` | `courses` |
| `query.py` | `FIND_USER_ENROLLMENT` | `SELECT` | `enrollments` |

## Source references

- [`api_15_courses_enrollment_status`](../../../app/modules/guest/api_15_courses_enrollment_status/)
- [`__init__.py`](../../../app/modules/guest/api_15_courses_enrollment_status/__init__.py), [`models.py`](../../../app/modules/guest/api_15_courses_enrollment_status/models.py), [`query.py`](../../../app/modules/guest/api_15_courses_enrollment_status/query.py), [`validate.py`](../../../app/modules/guest/api_15_courses_enrollment_status/validate.py), [`view.py`](../../../app/modules/guest/api_15_courses_enrollment_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
