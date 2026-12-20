---
title: "Định nghĩa table"
dd_id: "028"
api_name: "Lấy metadata/câu hỏi được phép hiển thị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_QUIZ_BY_ID` | `SELECT` | `quizzes`, `enrollments` |
| `query.py` | `FIND_QUIZ_QUESTIONS` | `SELECT` | `quiz_questions` |
| `query.py` | `FIND_QUIZ_CHOICES` | `SELECT` | `quiz_choices`, `quiz_questions` |

## Source references

- [`api_28_quizzes_detail`](../../../app/modules/student/api_28_quizzes_detail/)
- [`__init__.py`](../../../app/modules/student/api_28_quizzes_detail/__init__.py), [`models.py`](../../../app/modules/student/api_28_quizzes_detail/models.py), [`query.py`](../../../app/modules/student/api_28_quizzes_detail/query.py), [`validate.py`](../../../app/modules/student/api_28_quizzes_detail/validate.py), [`view.py`](../../../app/modules/student/api_28_quizzes_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
