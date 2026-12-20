---
title: "Table — quiz_questions delete"
dd_id: "090"
api_name: "Xóa quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Table — quiz_questions delete

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `DELETE_ADMIN_QUIZ_CHOICES` | `DELETE` | `quiz_choices` |
| `query.py` | `DELETE_ADMIN_QUIZ_QUESTIONS` | `DELETE` | `quiz_questions` |
| `query.py` | `DELETE_ADMIN_QUIZ` | `DELETE` | `quizzes` |

## Source references

- [`api_90_admin_quizzes_delete`](../../../app/modules/admin/api_90_admin_quizzes_delete/)
- [`__init__.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/models.py), [`query.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/query.py), [`validate.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/validate.py), [`view.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
