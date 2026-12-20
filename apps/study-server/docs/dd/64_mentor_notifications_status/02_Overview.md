---
title: "Overview"
order: 2
dd_id: "064"
api_name: "Theo dõi trạng thái gửi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `064` |
| Tên API | `Theo dõi trạng thái gửi` |
| Method / endpoint | `GET /api/v1/mentor/notifications/{notification_id}/status` |
| Route handler | `get_mentor_notification_status_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorNotificationStatusEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/notifications/{notification_id}/status` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_64_mentor_notification_status`](../../../app/modules/mentor/api_64_mentor_notification_status/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_64_mentor_notification_status/__init__.py), [`models.py`](../../../app/modules/mentor/api_64_mentor_notification_status/models.py), [`query.py`](../../../app/modules/mentor/api_64_mentor_notification_status/query.py), [`validate.py`](../../../app/modules/mentor/api_64_mentor_notification_status/validate.py), [`view.py`](../../../app/modules/mentor/api_64_mentor_notification_status/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_status_from_counts`, `_map_operation`, `get_mentor_notification_status`.
- Validation functions khai báo: `parse_notification_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
