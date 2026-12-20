---
title: "Định nghĩa table"
dd_id: "094"
api_name: "Admin cập nhật notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_NOTIFICATION` | `SELECT` | `notifications`, `OF` |
| `query.py` | `LOCK_ADMIN_NOTIFICATION_DELIVERIES` | `SELECT` | `notification_deliveries`, `OF` |
| `query.py` | `UPDATE_ADMIN_NOTIFICATION` | `UPDATE` | `notifications` |

## Source references

- [`api_94_admin_notifications_update`](../../../app/modules/admin/api_94_admin_notifications_update/)
- [`__init__.py`](../../../app/modules/admin/api_94_admin_notifications_update/__init__.py), [`models.py`](../../../app/modules/admin/api_94_admin_notifications_update/models.py), [`query.py`](../../../app/modules/admin/api_94_admin_notifications_update/query.py), [`validate.py`](../../../app/modules/admin/api_94_admin_notifications_update/validate.py), [`view.py`](../../../app/modules/admin/api_94_admin_notifications_update/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
