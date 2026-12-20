---
title: "Định nghĩa table"
dd_id: "087"
api_name: "Lấy danh sách quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_QUIZZES` | `SELECT` | `quizzes` |
| `query.py` | `LIST_ADMIN_QUIZZES` | `SELECT` | `quizzes` |

## Source references

- [`api_87_admin_quizzes_list`](../../../app/modules/admin/api_87_admin_quizzes_list/)
- [`__init__.py`](../../../app/modules/admin/api_87_admin_quizzes_list/__init__.py), [`models.py`](../../../app/modules/admin/api_87_admin_quizzes_list/models.py), [`query.py`](../../../app/modules/admin/api_87_admin_quizzes_list/query.py), [`validate.py`](../../../app/modules/admin/api_87_admin_quizzes_list/validate.py), [`view.py`](../../../app/modules/admin/api_87_admin_quizzes_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
