---
title: "Delivery cancellation mapping"
dd_id: "095"
api_name: "Admin xóa hoặc hủy notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Delivery cancellation mapping

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_NOTIFICATION_FOR_DELETE` | `SELECT` | `notifications`, `OF` |
| `query.py` | `LOCK_ADMIN_NOTIFICATION_DELIVERIES_FOR_DELETE` | `SELECT` | `notification_deliveries`, `OF` |
| `query.py` | `DELETE_ADMIN_NOTIFICATION` | `DELETE` | `notifications` |

## Source references

- [`api_95_admin_notifications_delete`](../../../app/modules/admin/api_95_admin_notifications_delete/)
- [`__init__.py`](../../../app/modules/admin/api_95_admin_notifications_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_95_admin_notifications_delete/models.py), [`query.py`](../../../app/modules/admin/api_95_admin_notifications_delete/query.py), [`validate.py`](../../../app/modules/admin/api_95_admin_notifications_delete/validate.py), [`view.py`](../../../app/modules/admin/api_95_admin_notifications_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
