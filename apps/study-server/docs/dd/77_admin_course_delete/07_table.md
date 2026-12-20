---
title: "Định nghĩa table"
dd_id: "077"
api_name: "Xóa khóa học Admin theo policy AC-32"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_COURSE_FOR_DELETE` | `SELECT` | `courses` |
| `query.py` | `CHECK_ADMIN_COURSE_DELETE_DEPENDENCIES` | `SELECT` | `enrollments`, `contents`, `lessons`, `quizzes`, `assignments` |
| `query.py` | `SOFT_DELETE_ADMIN_COURSE` | `UPDATE` | `courses` |

## Source references

- [`api_77_admin_course_delete`](../../../app/modules/admin/api_77_admin_course_delete/)
- [`__init__.py`](../../../app/modules/admin/api_77_admin_course_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_77_admin_course_delete/models.py), [`query.py`](../../../app/modules/admin/api_77_admin_course_delete/query.py), [`validate.py`](../../../app/modules/admin/api_77_admin_course_delete/validate.py), [`view.py`](../../../app/modules/admin/api_77_admin_course_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
