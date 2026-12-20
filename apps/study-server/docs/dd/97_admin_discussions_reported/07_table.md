---
title: "Table Mapping"
dd_id: "097"
api_name: "Lấy reported discussions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Table Mapping

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_REPORTED_DISCUSSIONS` | `SELECT` | `discussions`, `discussion_reports` |
| `query.py` | `COUNT_ADMIN_REPORTED_DISCUSSION_SUMMARY` | `SELECT` | `discussion_reports`, `discussions` |
| `query.py` | `LIST_ADMIN_REPORTED_DISCUSSIONS` | `SELECT` | `discussion_reports`, `latest_matching_reports`, `discussions`, `active_report_counts`, `users` |

## Source references

- [`api_97_admin_discussions_reported`](../../../app/modules/admin/api_97_admin_discussions_reported/)
- [`__init__.py`](../../../app/modules/admin/api_97_admin_discussions_reported/__init__.py), [`models.py`](../../../app/modules/admin/api_97_admin_discussions_reported/models.py), [`query.py`](../../../app/modules/admin/api_97_admin_discussions_reported/query.py), [`validate.py`](../../../app/modules/admin/api_97_admin_discussions_reported/validate.py), [`view.py`](../../../app/modules/admin/api_97_admin_discussions_reported/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
