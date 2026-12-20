---
title: "Overview"
order: 2
dd_id: "096"
api_name: "Xem trạng thái delivery notification Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `096` |
| Tên API | `Xem trạng thái delivery notification Admin` |
| Method / endpoint | `GET /api/v1/admin/notifications/{notification_id}/status` |
| Route handler | `get_admin_notification_status_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminNotificationStatusEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/notifications/{notification_id}/status` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_96_admin_notifications_status`](../../../app/modules/admin/api_96_admin_notifications_status/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_96_admin_notifications_status/__init__.py), [`models.py`](../../../app/modules/admin/api_96_admin_notifications_status/models.py), [`query.py`](../../../app/modules/admin/api_96_admin_notifications_status/query.py), [`validate.py`](../../../app/modules/admin/api_96_admin_notifications_status/validate.py), [`view.py`](../../../app/modules/admin/api_96_admin_notifications_status/view.py).
- View functions khai báo: `_not_found`, `_internal_error`, `_rollback_safely`, `_map_notification`, `get_admin_notification_status`.
- Validation functions khai báo: `parse_admin_notification_status_id`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
