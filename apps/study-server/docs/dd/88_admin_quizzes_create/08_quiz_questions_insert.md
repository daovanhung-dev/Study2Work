---
title: "Định nghĩa table — quiz_questions INSERT"
dd_id: "088"
api_name: "Tạo quiz mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table — quiz_questions INSERT

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `INSERT_ADMIN_QUIZ` | `INSERT` | `quizzes` |
| `query.py` | `INSERT_ADMIN_QUIZ_QUESTION` | `INSERT` | `quiz_questions` |
| `query.py` | `INSERT_ADMIN_QUIZ_CHOICE` | `INSERT` | `quiz_choices` |

## Source references

- [`api_88_admin_quizzes_create`](../../../app/modules/admin/api_88_admin_quizzes_create/)
- [`__init__.py`](../../../app/modules/admin/api_88_admin_quizzes_create/__init__.py), [`models.py`](../../../app/modules/admin/api_88_admin_quizzes_create/models.py), [`query.py`](../../../app/modules/admin/api_88_admin_quizzes_create/query.py), [`validate.py`](../../../app/modules/admin/api_88_admin_quizzes_create/validate.py), [`view.py`](../../../app/modules/admin/api_88_admin_quizzes_create/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
