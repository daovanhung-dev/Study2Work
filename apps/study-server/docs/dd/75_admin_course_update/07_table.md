---
title: "Định nghĩa table"
dd_id: "075"
api_name: "Cập nhật metadata khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_ADMIN_COURSE_METADATA` | `UPDATE` | `courses` |
| `query.py` | `SELECT_ACTIVE_ADMIN_COURSE_CATEGORY` | `SELECT` | `categories` |

## Source references

- [`api_75_admin_course_update`](../../../app/modules/admin/api_75_admin_course_update/)
- [`__init__.py`](../../../app/modules/admin/api_75_admin_course_update/__init__.py), [`models.py`](../../../app/modules/admin/api_75_admin_course_update/models.py), [`query.py`](../../../app/modules/admin/api_75_admin_course_update/query.py), [`validate.py`](../../../app/modules/admin/api_75_admin_course_update/validate.py), [`view.py`](../../../app/modules/admin/api_75_admin_course_update/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
