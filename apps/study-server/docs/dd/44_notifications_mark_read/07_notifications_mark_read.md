---
title: "Định nghĩa `notifications` `UPDATE`"
dd_id: "044"
api_name: "Đánh dấu một thông báo đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa `notifications` `UPDATE`

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADDRESSABLE_NOTIFICATION` | `SELECT` | `notifications`, `notification_recipients`, `OF` |
| `query.py` | `UPSERT_NOTIFICATION_READ` | `INSERT` | `notifications`, `notification_recipients`, `SET` |
| `query.py` | `GET_READ_NOTIFICATION` | `SELECT` | `notifications`, `notification_recipients` |

## Source references

- [`api_44_notifications_mark_read`](../../../app/modules/student/api_44_notifications_mark_read/)
- [`__init__.py`](../../../app/modules/student/api_44_notifications_mark_read/__init__.py), [`models.py`](../../../app/modules/student/api_44_notifications_mark_read/models.py), [`query.py`](../../../app/modules/student/api_44_notifications_mark_read/query.py), [`validate.py`](../../../app/modules/student/api_44_notifications_mark_read/validate.py), [`view.py`](../../../app/modules/student/api_44_notifications_mark_read/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
