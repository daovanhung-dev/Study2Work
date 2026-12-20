---
title: "Định nghĩa table"
dd_id: "101"
api_name: "Lấy KPI tổng quan"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_REPORT_USERS` | `SELECT` | `users` |
| `query.py` | `COUNT_ADMIN_REPORT_COURSES` | `SELECT` | `courses` |
| `query.py` | `COUNT_ADMIN_REPORT_ENROLLMENTS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_ADMIN_REPORT_DISCUSSIONS` | `SELECT` | `discussions` |

## Source references

- [`api_101_admin_reports_summary`](../../../app/modules/admin/api_101_admin_reports_summary/)
- [`__init__.py`](../../../app/modules/admin/api_101_admin_reports_summary/__init__.py), [`models.py`](../../../app/modules/admin/api_101_admin_reports_summary/models.py), [`query.py`](../../../app/modules/admin/api_101_admin_reports_summary/query.py), [`validate.py`](../../../app/modules/admin/api_101_admin_reports_summary/validate.py), [`view.py`](../../../app/modules/admin/api_101_admin_reports_summary/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
