---
title: "Overview"
order: 2
dd_id: "044"
api_name: "Đánh dấu một thông báo đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `044` |
| Tên API | `Đánh dấu một thông báo đã đọc` |
| Method / endpoint | `PATCH /api/v1/notifications/{notification_id}/read` |
| Route handler | `mark_student_notification_read` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/notifications/{notification_id}/read` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_44_notifications_mark_read`](../../../app/modules/student/api_44_notifications_mark_read/).
- Module files: [`__init__.py`](../../../app/modules/student/api_44_notifications_mark_read/__init__.py), [`models.py`](../../../app/modules/student/api_44_notifications_mark_read/models.py), [`query.py`](../../../app/modules/student/api_44_notifications_mark_read/query.py), [`validate.py`](../../../app/modules/student/api_44_notifications_mark_read/validate.py), [`view.py`](../../../app/modules/student/api_44_notifications_mark_read/view.py).
- View functions khai báo: `mark_notification_read`.
- Validation functions khai báo: `validate_mark_notification_read`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
