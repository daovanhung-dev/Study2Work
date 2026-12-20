---
title: "Định nghĩa table — assignment_submissions feedback update"
dd_id: "057"
api_name: "Lưu feedback bài nộp Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table — assignment_submissions feedback update

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_MENTOR_SUBMISSION_FEEDBACK` | `UPDATE` | `assignments`, `courses`, `assignment_submissions` |

## Source references

- [`api_57_mentor_submissions_feedback`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/)
- [`__init__.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/__init__.py), [`models.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/models.py), [`query.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/query.py), [`validate.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/validate.py), [`view.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
