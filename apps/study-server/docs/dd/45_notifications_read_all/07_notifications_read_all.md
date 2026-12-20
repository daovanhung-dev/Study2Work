---
title: "Định nghĩa notifications UPDATE"
dd_id: "045"
api_name: "Đánh dấu tất cả đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa notifications UPDATE

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `MARK_ALL_USER_NOTIFICATIONS_READ` | `INSERT` | `notifications`, `notification_recipients`, `SET` |

## Source references

- [`api_45_notifications_read_all`](../../../app/modules/student/api_45_notifications_read_all/)
- [`__init__.py`](../../../app/modules/student/api_45_notifications_read_all/__init__.py), [`models.py`](../../../app/modules/student/api_45_notifications_read_all/models.py), [`query.py`](../../../app/modules/student/api_45_notifications_read_all/query.py), [`view.py`](../../../app/modules/student/api_45_notifications_read_all/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
