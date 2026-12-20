---
title: "Định nghĩa table"
dd_id: "092"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_NOTIFICATIONS` | `SELECT` | `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary` |
| `query.py` | `LIST_ADMIN_NOTIFICATIONS` | `SELECT` | `notification_deliveries`, `notifications`, `notification_rows`, `delivery_summary` |

## Source references

- [`api_92_admin_notifications_list`](../../../app/modules/admin/api_92_admin_notifications_list/)
- [`__init__.py`](../../../app/modules/admin/api_92_admin_notifications_list/__init__.py), [`models.py`](../../../app/modules/admin/api_92_admin_notifications_list/models.py), [`query.py`](../../../app/modules/admin/api_92_admin_notifications_list/query.py), [`validate.py`](../../../app/modules/admin/api_92_admin_notifications_list/validate.py), [`view.py`](../../../app/modules/admin/api_92_admin_notifications_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
