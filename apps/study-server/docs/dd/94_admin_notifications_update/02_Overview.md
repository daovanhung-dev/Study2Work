---
title: "Overview"
order: 2
dd_id: "094"
api_name: "Admin cập nhật notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `094` |
| Tên API | `Admin cập nhật notification` |
| Method / endpoint | `PUT /api/v1/admin/notifications/{notification_id}` |
| Route handler | `update_admin_notification_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminNotificationEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/admin/notifications/{notification_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_94_admin_notifications_update`](../../../app/modules/admin/api_94_admin_notifications_update/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_94_admin_notifications_update/__init__.py), [`models.py`](../../../app/modules/admin/api_94_admin_notifications_update/models.py), [`query.py`](../../../app/modules/admin/api_94_admin_notifications_update/query.py), [`validate.py`](../../../app/modules/admin/api_94_admin_notifications_update/validate.py), [`view.py`](../../../app/modules/admin/api_94_admin_notifications_update/view.py).
- View functions khai báo: `_error`, `_rollback_safely`, `_notification_row_matches`, `_delivery_projection`, `_not_found`, `_invalid_state`, `_internal_error`, `update_admin_notification`.
- Validation functions khai báo: `_validation_error`, `validate_admin_notification_update_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
