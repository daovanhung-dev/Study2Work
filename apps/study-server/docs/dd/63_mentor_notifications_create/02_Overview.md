---
title: "Overview"
order: 2
dd_id: "063"
api_name: "Tạo và phát thông báo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `063` |
| Tên API | `Tạo và phát thông báo` |
| Method / endpoint | `POST /api/v1/mentor/notifications` |
| Route handler | `create_mentor_notifications_endpoint` |
| HTTP success status khai báo tại route | `202` |
| Response model khai báo tại route | `CreateNotificationEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/notifications` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_63_mentor_notifications_create`](../../../app/modules/mentor/api_63_mentor_notifications_create/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/__init__.py), [`models.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/models.py), [`query.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/query.py), [`validate.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/validate.py), [`view.py`](../../../app/modules/mentor/api_63_mentor_notifications_create/view.py).
- View functions khai báo: `_is_database_unavailable`, `_error_response`, `_access_denied`, `_dependency_unavailable`, `_internal_error`, `_rollback_safely`, `_validated_scope`, `_map_notification_insert`, `_map_delivery_insert`, `_query_error_response`, `_accept_notification_batch`, `create_mentor_notifications`.
- Validation functions khai báo: `_validation_error`, `_parse_recipients`, `_parse_channels`, `validate_notification_request`.
- Literal role guard tìm thấy trong module: `STUDENT`, `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
