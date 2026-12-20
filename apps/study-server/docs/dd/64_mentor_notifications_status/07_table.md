---
title: "Định nghĩa table"
dd_id: "064"
api_name: "Theo dõi trạng thái gửi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_NOTIFICATION_STATUS` | `SELECT` | `notifications`, `notification_deliveries` |

## Source references

- [`api_64_mentor_notification_status`](../../../app/modules/mentor/api_64_mentor_notification_status/)
- [`__init__.py`](../../../app/modules/mentor/api_64_mentor_notification_status/__init__.py), [`models.py`](../../../app/modules/mentor/api_64_mentor_notification_status/models.py), [`query.py`](../../../app/modules/mentor/api_64_mentor_notification_status/query.py), [`validate.py`](../../../app/modules/mentor/api_64_mentor_notification_status/validate.py), [`view.py`](../../../app/modules/mentor/api_64_mentor_notification_status/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
