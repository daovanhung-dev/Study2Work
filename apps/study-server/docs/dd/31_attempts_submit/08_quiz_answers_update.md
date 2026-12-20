---
title: "Định nghĩa table"
dd_id: "031"
api_name: "Khóa attempt và bắt đầu chấm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `MARK_QUESTION_ANSWERS` | `UPDATE` | `quiz_answers` |
| `query.py` | `SET_QUESTION_SCORE` | `UPDATE` | `quiz_answers` |
| `query.py` | `FINALIZE_ATTEMPT` | `UPDATE` | `quiz_attempts` |

## Source references

- [`api_31_attempts_submit`](../../../app/modules/student/api_31_attempts_submit/)
- [`__init__.py`](../../../app/modules/student/api_31_attempts_submit/__init__.py), [`models.py`](../../../app/modules/student/api_31_attempts_submit/models.py), [`query.py`](../../../app/modules/student/api_31_attempts_submit/query.py), [`validate.py`](../../../app/modules/student/api_31_attempts_submit/validate.py), [`view.py`](../../../app/modules/student/api_31_attempts_submit/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
