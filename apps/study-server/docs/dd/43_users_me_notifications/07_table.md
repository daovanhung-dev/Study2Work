---
title: "Định nghĩa table"
dd_id: "043"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_USER_NOTIFICATIONS` | `SELECT` | `notifications`, `notification_recipients` |
| `query.py` | `LIST_USER_NOTIFICATIONS` | `SELECT` | `notifications`, `notification_recipients` |

## Source references

- [`api_43_users_me_notifications`](../../../app/modules/student/api_43_users_me_notifications/)
- [`__init__.py`](../../../app/modules/student/api_43_users_me_notifications/__init__.py), [`models.py`](../../../app/modules/student/api_43_users_me_notifications/models.py), [`query.py`](../../../app/modules/student/api_43_users_me_notifications/query.py), [`validate.py`](../../../app/modules/student/api_43_users_me_notifications/validate.py), [`view.py`](../../../app/modules/student/api_43_users_me_notifications/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
