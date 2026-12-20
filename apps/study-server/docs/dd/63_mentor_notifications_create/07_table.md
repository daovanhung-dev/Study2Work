---
title: "Định nghĩa table"
dd_id: "063"
api_name: "Tạo và phát thông báo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_COMMON_MENTOR_COURSE_FOR_RECIPIENTS` | `SELECT` | `courses`, `enrollments`, `users` |
| `query.py` | `INSERT_NOTIFICATION` | `INSERT` | `notifications` |
| `query.py` | `INSERT_NOTIFICATION_DELIVERY` | `INSERT` | `notification_deliveries` |

## Source references

- [`api_63_mentor_notifications_create`](../../../app/modules/mentor/api_63_mentor_notifications_create/)
- [`__init__.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/__init__.py), [`models.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/models.py), [`query.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/query.py), [`validate.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/validate.py), [`view.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
