---
title: "Định nghĩa table"
dd_id: "029"
api_name: "Tạo attempt"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_QUIZ_BY_ID` | `SELECT` | `quizzes`, `enrollments`, `OF` |
| `query.py` | `FIND_ACTIVE_ATTEMPT` | `SELECT` | `quiz_attempts` |
| `query.py` | `INSERT_QUIZ_ATTEMPT` | `INSERT` | `quizzes`, `enrollments`, `quiz_attempts` |

## Source references

- [`api_29_quizzes_attempts`](../../../app/modules/student/api_29_quizzes_attempts/)
- [`__init__.py`](../../../app/modules/student/api_29_quizzes_attempts/__init__.py), [`models.py`](../../../app/modules/student/api_29_quizzes_attempts/models.py), [`query.py`](../../../app/modules/student/api_29_quizzes_attempts/query.py), [`validate.py`](../../../app/modules/student/api_29_quizzes_attempts/validate.py), [`view.py`](../../../app/modules/student/api_29_quizzes_attempts/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
