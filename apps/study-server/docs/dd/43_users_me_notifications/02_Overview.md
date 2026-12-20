---
title: "Overview"
order: 2
dd_id: "043"
api_name: "Lấy notification list"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `043` |
| Tên API | `Lấy notification list` |
| Method / endpoint | `GET /api/v1/users/me/notifications` |
| Route handler | `student_notifications` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me/notifications` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_43_users_me_notifications`](../../../app/modules/student/api_43_users_me_notifications/).
- Module files: [`__init__.py`](../../../app/modules/student/api_43_users_me_notifications/__init__.py), [`models.py`](../../../app/modules/student/api_43_users_me_notifications/models.py), [`query.py`](../../../app/modules/student/api_43_users_me_notifications/query.py), [`validate.py`](../../../app/modules/student/api_43_users_me_notifications/validate.py), [`view.py`](../../../app/modules/student/api_43_users_me_notifications/view.py).
- View functions khai báo: `get_notifications`.
- Validation functions khai báo: `validate_notification_list`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
