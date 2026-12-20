---
title: "Định nghĩa table"
dd_id: "036"
api_name: "Xác nhận dữ liệu đã nộp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_STUDENT_SUBMISSION` | `SELECT` | `assignment_submissions`, `assignments`, `uploads` |

## Source references

- [`api_36_submissions_detail`](../../../app/modules/student/api_36_submissions_detail/)
- [`__init__.py`](../../../app/modules/student/api_36_submissions_detail/__init__.py), [`models.py`](../../../app/modules/student/api_36_submissions_detail/models.py), [`query.py`](../../../app/modules/student/api_36_submissions_detail/query.py), [`validate.py`](../../../app/modules/student/api_36_submissions_detail/validate.py), [`view.py`](../../../app/modules/student/api_36_submissions_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
