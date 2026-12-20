---
title: "Định nghĩa table"
dd_id: "035"
api_name: "Tạo/nộp submission"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ASSIGNMENT` | `SELECT` | `assignments` |
| `query.py` | `FIND_ACTIVE_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_SUBMISSION_UPLOAD` | `SELECT` | `uploads` |
| `query.py` | `INSERT_SUBMISSION` | `INSERT` | `assignment_submissions` |

## Source references

- [`api_35_assignments_submissions`](../../../app/modules/student/api_35_assignments_submissions/)
- [`__init__.py`](../../../app/modules/student/api_35_assignments_submissions/__init__.py), [`models.py`](../../../app/modules/student/api_35_assignments_submissions/models.py), [`query.py`](../../../app/modules/student/api_35_assignments_submissions/query.py), [`validate.py`](../../../app/modules/student/api_35_assignments_submissions/validate.py), [`view.py`](../../../app/modules/student/api_35_assignments_submissions/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
