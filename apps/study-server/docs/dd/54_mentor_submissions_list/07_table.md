---
title: "Định nghĩa table"
dd_id: "054"
api_name: "Lấy submissions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `COUNT_MENTOR_SUBMISSIONS` | `SELECT` | `assignment_submissions`, `assignments`, `courses`, `users` |
| `query.py` | `LIST_MENTOR_SUBMISSIONS` | `SELECT` | `assignment_submissions`, `uploads`, `assignments`, `courses`, `users`, `LATERAL` |

## Source references

- [`api_54_mentor_submissions_list`](../../../app/modules/mentor/api_54_mentor_submissions_list/)
- [`__init__.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/__init__.py), [`models.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/models.py), [`query.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/query.py), [`view.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
