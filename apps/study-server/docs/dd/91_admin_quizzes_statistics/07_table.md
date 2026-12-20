---
title: "Định nghĩa table"
dd_id: "091"
api_name: "Xem thống kê quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `GET_ADMIN_QUIZ_STATISTICS` | `SELECT` | `quizzes`, `quiz_attempts` |

## Source references

- [`api_91_admin_quizzes_statistics`](../../../app/modules/admin/api_91_admin_quizzes_statistics/)
- [`__init__.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/__init__.py), [`models.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/models.py), [`query.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/query.py), [`validate.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/validate.py), [`view.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
