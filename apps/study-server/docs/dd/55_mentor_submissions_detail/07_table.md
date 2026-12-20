---
title: "Định nghĩa table"
dd_id: "055"
api_name: "Lấy bài làm và rubric Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_SUBMISSION` | `SELECT` | `assignment_submissions`, `uploads`, `assignments`, `courses`, `LATERAL` |

## Source references

- [`api_55_mentor_submissions_detail`](../../../app/modules/mentor/api_55_mentor_submissions_detail/)
- [`__init__.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/models.py), [`query.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
