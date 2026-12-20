---
title: "Overview"
order: 2
dd_id: "093"
api_name: "Tạo/phát notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `093` |
| Tên API | `Tạo/phát notification` |
| Method / endpoint | `POST /api/v1/admin/notifications` |
| Route handler | `create_admin_notification_endpoint` |
| HTTP success status khai báo tại route | `202` |
| Response model khai báo tại route | `CreateAdminNotificationEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/admin/notifications` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_93_admin_notifications_create`](../../../app/modules/admin/api_93_admin_notifications_create/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_93_admin_notifications_create/__init__.py), [`models.py`](../../../app/modules/admin/api_93_admin_notifications_create/models.py), [`query.py`](../../../app/modules/admin/api_93_admin_notifications_create/query.py), [`validate.py`](../../../app/modules/admin/api_93_admin_notifications_create/validate.py), [`view.py`](../../../app/modules/admin/api_93_admin_notifications_create/view.py).
- View functions khai báo: `_is_database_unavailable`, `_internal_error`, `_dependency_unavailable`, `_rollback_safely`, `_query_error_response`, `_recipient_projection_matches`, `_map_notification_insert`, `_map_delivery_insert`, `_recipient_validation_error`, `_create_notification_batch`, `create_admin_notification`.
- Validation functions khai báo: `_validation_response`, `_field_errors`, `_invalid_body_response`, `validate_create_admin_notification_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
