---
title: "Table Insert — quiz_questions"
dd_id: "089"
api_name: "Cập nhật quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Table Insert — quiz_questions

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_QUIZ` | `SELECT` | `quizzes`, `OF` |
| `query.py` | `LOCK_ADMIN_QUIZ_QUESTIONS` | `SELECT` | `quiz_questions`, `OF` |
| `query.py` | `LOCK_ADMIN_QUIZ_CHOICES` | `SELECT` | `quiz_choices`, `quiz_questions`, `OF` |
| `query.py` | `CHECK_ADMIN_QUIZ_HISTORY` | `SELECT` | `quiz_attempts`, `quiz_answers`, `quiz_questions`, `quiz_choices` |
| `query.py` | `LOCK_ADMIN_QUIZ_COURSE` | `SELECT` | `courses` |
| `query.py` | `UPDATE_ADMIN_QUIZ` | `UPDATE` | `quizzes` |
| `query.py` | `DELETE_ADMIN_QUIZ_CHOICES` | `DELETE` | `quiz_choices` |
| `query.py` | `DELETE_ADMIN_QUIZ_QUESTIONS` | `DELETE` | `quiz_questions` |

## Source references

- [`api_89_admin_quizzes_update`](../../../app/modules/admin/api_89_admin_quizzes_update/)
- [`__init__.py`](../../../app/modules/admin/api_89_admin_quizzes_update/__init__.py), [`models.py`](../../../app/modules/admin/api_89_admin_quizzes_update/models.py), [`query.py`](../../../app/modules/admin/api_89_admin_quizzes_update/query.py), [`validate.py`](../../../app/modules/admin/api_89_admin_quizzes_update/validate.py), [`view.py`](../../../app/modules/admin/api_89_admin_quizzes_update/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
