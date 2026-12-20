---
title: "Overview"
order: 2
dd_id: "092"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `092` |
| Tên API | `Lấy notification list` |
| Method / endpoint | `GET /api/v1/admin/notifications` |
| Route handler | `get_admin_notifications_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminNotificationsEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/notifications` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_92_admin_notifications_list`](../../../app/modules/admin/api_92_admin_notifications_list/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_92_admin_notifications_list/__init__.py), [`models.py`](../../../app/modules/admin/api_92_admin_notifications_list/models.py), [`query.py`](../../../app/modules/admin/api_92_admin_notifications_list/query.py), [`validate.py`](../../../app/modules/admin/api_92_admin_notifications_list/validate.py), [`view.py`](../../../app/modules/admin/api_92_admin_notifications_list/view.py).
- View functions khai báo: `_is_database_unavailable`, `_internal_error`, `_dependency_unavailable`, `_rollback_safely`, `_query_error_response`, `_query_parameters`, `_normalize_count_row`, `_map_notification_row`, `_map_notification_page`, `get_admin_notifications`.
- Validation functions khai báo: `_parse_int32`, `_invalid_page`, `validate_admin_notifications_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
