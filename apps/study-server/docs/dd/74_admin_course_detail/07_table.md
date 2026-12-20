---
title: "Định nghĩa table"
dd_id: "074"
api_name: "Lấy chi tiết course quản trị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_COURSE_DETAIL` | `SELECT` | `courses`, `users`, `categories` |

## Source references

- [`api_74_admin_course_detail`](../../../app/modules/admin/api_74_admin_course_detail/)
- [`__init__.py`](../../../app/modules/admin/api_74_admin_course_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_74_admin_course_detail/models.py), [`query.py`](../../../app/modules/admin/api_74_admin_course_detail/query.py), [`validate.py`](../../../app/modules/admin/api_74_admin_course_detail/validate.py), [`view.py`](../../../app/modules/admin/api_74_admin_course_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
