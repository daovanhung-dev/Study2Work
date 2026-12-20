---
title: "Định nghĩa table"
dd_id: "096"
api_name: "Xem trạng thái delivery notification Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_NOTIFICATION_STATUS` | `SELECT` | `notification_deliveries`, `notifications`, `delivery_summary` |

## Source references

- [`api_96_admin_notifications_status`](../../../app/modules/admin/api_96_admin_notifications_status/)
- [`__init__.py`](../../../app/modules/admin/api_96_admin_notifications_status/__init__.py), [`models.py`](../../../app/modules/admin/api_96_admin_notifications_status/models.py), [`query.py`](../../../app/modules/admin/api_96_admin_notifications_status/query.py), [`validate.py`](../../../app/modules/admin/api_96_admin_notifications_status/validate.py), [`view.py`](../../../app/modules/admin/api_96_admin_notifications_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
