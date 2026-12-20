---
title: "Định nghĩa table"
dd_id: "056"
api_name: "Lưu điểm bài làm Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_MENTOR_SUBMISSION_GRADE` | `UPDATE` | `assignments`, `courses`, `assignment_submissions` |

## Source references

- [`api_56_mentor_submissions_grade`](../../../app/modules/mentor/api_56_mentor_submissions_grade/)
- [`__init__.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/__init__.py), [`models.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/models.py), [`query.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/query.py), [`validate.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/validate.py), [`view.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
