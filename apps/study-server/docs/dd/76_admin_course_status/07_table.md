---
title: "Định nghĩa table"
dd_id: "076"
api_name: "Thay đổi trạng thái khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_COURSE_STATUS` | `SELECT` | `courses` |
| `query.py` | `UPDATE_ADMIN_COURSE_STATUS` | `UPDATE` | `courses` |
| `query.py` | `INSERT_ADMIN_COURSE_STATUS_AUDIT` | `INSERT` | `course_status_audit_logs` |

## Source references

- [`api_76_admin_course_status`](../../../app/modules/admin/api_76_admin_course_status/)
- [`__init__.py`](../../../app/modules/admin/api_76_admin_course_status/__init__.py), [`models.py`](../../../app/modules/admin/api_76_admin_course_status/models.py), [`query.py`](../../../app/modules/admin/api_76_admin_course_status/query.py), [`validate.py`](../../../app/modules/admin/api_76_admin_course_status/validate.py), [`view.py`](../../../app/modules/admin/api_76_admin_course_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
