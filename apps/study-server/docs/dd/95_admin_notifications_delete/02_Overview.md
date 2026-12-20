---
title: "Overview"
order: 2
dd_id: "095"
api_name: "Admin xóa hoặc hủy notification"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `095` |
| Tên API | `Admin xóa hoặc hủy notification` |
| Method / endpoint | `DELETE /api/v1/admin/notifications/{notification_id}` |
| Route handler | `delete_admin_notification_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `DeleteAdminNotificationEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`DELETE /api/v1/admin/notifications/{notification_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_95_admin_notifications_delete`](../../../app/modules/admin/api_95_admin_notifications_delete/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_95_admin_notifications_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_95_admin_notifications_delete/models.py), [`query.py`](../../../app/modules/admin/api_95_admin_notifications_delete/query.py), [`validate.py`](../../../app/modules/admin/api_95_admin_notifications_delete/validate.py), [`view.py`](../../../app/modules/admin/api_95_admin_notifications_delete/view.py).
- View functions khai báo: `_error`, `_rollback_safely`, `_not_found`, `_invalid_state`, `_internal_error`, `_notification_row_matches`, `_delivery_projection`, `_map_delete_result`, `delete_admin_notification`.
- Validation functions khai báo: `parse_admin_notification_delete_id`, `validate_admin_notification_delete_path`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
