---
title: "Định nghĩa table"
dd_id: "033"
api_name: "Lấy đề bài/rule/deadline"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `ASSIGNMENT_BY_ID` | `SELECT` | `assignments` |

## Source references

- [`api_33_assignments_detail`](../../../app/modules/student/api_33_assignments_detail/)
- [`__init__.py`](../../../app/modules/student/api_33_assignments_detail/__init__.py), [`models.py`](../../../app/modules/student/api_33_assignments_detail/models.py), [`query.py`](../../../app/modules/student/api_33_assignments_detail/query.py), [`validate.py`](../../../app/modules/student/api_33_assignments_detail/validate.py), [`view.py`](../../../app/modules/student/api_33_assignments_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
