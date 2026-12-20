---
title: "Định nghĩa table"
dd_id: "085"
api_name: "Đổi trạng thái lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_LESSON_STATUS` | `SELECT` | `contents`, `lessons` |
| `query.py` | `UPDATE_ADMIN_LESSON_STATUS` | `UPDATE` | `lessons` |
| `query.py` | `INSERT_ADMIN_LESSON_STATUS_AUDIT` | `INSERT` | `lesson_status_audit_logs` |

## Source references

- [`api_85_admin_lesson_status`](../../../app/modules/admin/api_85_admin_lesson_status/)
- [`__init__.py`](../../../app/modules/admin/api_85_admin_lesson_status/__init__.py), [`models.py`](../../../app/modules/admin/api_85_admin_lesson_status/models.py), [`query.py`](../../../app/modules/admin/api_85_admin_lesson_status/query.py), [`validate.py`](../../../app/modules/admin/api_85_admin_lesson_status/validate.py), [`view.py`](../../../app/modules/admin/api_85_admin_lesson_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
