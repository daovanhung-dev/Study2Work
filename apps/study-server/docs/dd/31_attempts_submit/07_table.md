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
| `query.py` | `LOCK_SUBMIT_ATTEMPT` | `SELECT` | `quiz_attempts`, `quizzes`, `OF` |
| `query.py` | `LIST_QUIZ_QUESTIONS` | `SELECT` | `quiz_questions` |
| `query.py` | `LIST_QUESTION_CHOICES` | `SELECT` | `quiz_choices` |
| `query.py` | `LIST_ATTEMPT_ANSWERS` | `SELECT` | `quiz_answers` |
| `query.py` | `MARK_QUESTION_ANSWERS` | `UPDATE` | `quiz_answers` |
| `query.py` | `SET_QUESTION_SCORE` | `UPDATE` | `quiz_answers` |
| `query.py` | `FINALIZE_ATTEMPT` | `UPDATE` | `quiz_attempts` |
| `query.py` | `LIST_GRADED_ANSWERS` | `SELECT` | `quiz_questions`, `quiz_answers` |

## Source references

- [`api_31_attempts_submit`](../../../app/modules/student/api_31_attempts_submit/)
- [`__init__.py`](../../../app/modules/student/api_31_attempts_submit/__init__.py), [`models.py`](../../../app/modules/student/api_31_attempts_submit/models.py), [`query.py`](../../../app/modules/student/api_31_attempts_submit/query.py), [`validate.py`](../../../app/modules/student/api_31_attempts_submit/validate.py), [`view.py`](../../../app/modules/student/api_31_attempts_submit/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
