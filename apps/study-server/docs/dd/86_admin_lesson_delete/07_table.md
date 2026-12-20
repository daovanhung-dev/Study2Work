---
title: "Định nghĩa table"
dd_id: "086"
api_name: "Xóa lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_LESSON_FOR_DELETE` | `SELECT` | `lessons` |
| `query.py` | `CHECK_ADMIN_LESSON_DELETE_DEPENDENCIES` | `SELECT` | `lesson_progress`, `resources`, `lesson_uploads` |
| `query.py` | `SOFT_DELETE_ADMIN_LESSON` | `UPDATE` | `lessons` |

## Source references

- [`api_86_admin_lesson_delete`](../../../app/modules/admin/api_86_admin_lesson_delete/)
- [`__init__.py`](../../../app/modules/admin/api_86_admin_lesson_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_86_admin_lesson_delete/models.py), [`query.py`](../../../app/modules/admin/api_86_admin_lesson_delete/query.py), [`validate.py`](../../../app/modules/admin/api_86_admin_lesson_delete/validate.py), [`view.py`](../../../app/modules/admin/api_86_admin_lesson_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
