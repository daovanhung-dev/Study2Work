---
title: "Định nghĩa table"
dd_id: "093"
api_name: "Tạo/phát notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_NOTIFICATION_RECIPIENTS` | `SELECT` | `users` |
| `query.py` | `INSERT_ADMIN_NOTIFICATION` | `INSERT` | `notifications` |
| `query.py` | `INSERT_ADMIN_NOTIFICATION_DELIVERY` | `INSERT` | `notification_deliveries` |

## Source references

- [`api_93_admin_notifications_create`](../../../app/modules/admin/api_93_admin_notifications_create/)
- [`__init__.py`](../../../app/modules/admin/api_93_admin_notifications_create/__init__.py), [`models.py`](../../../app/modules/admin/api_93_admin_notifications_create/models.py), [`query.py`](../../../app/modules/admin/api_93_admin_notifications_create/query.py), [`validate.py`](../../../app/modules/admin/api_93_admin_notifications_create/validate.py), [`view.py`](../../../app/modules/admin/api_93_admin_notifications_create/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
