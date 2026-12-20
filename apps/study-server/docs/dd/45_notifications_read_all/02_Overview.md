---
title: "Overview"
order: 2
dd_id: "045"
api_name: "Đánh dấu tất cả đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `045` |
| Tên API | `Đánh dấu tất cả đã đọc` |
| Method / endpoint | `PATCH /api/v1/notifications/read-all` |
| Route handler | `mark_all_student_notifications_read` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/notifications/read-all` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_45_notifications_read_all`](../../../app/modules/student/api_45_notifications_read_all/).
- Module files: [`__init__.py`](../../../app/modules/student/api_45_notifications_read_all/__init__.py), [`models.py`](../../../app/modules/student/api_45_notifications_read_all/models.py), [`query.py`](../../../app/modules/student/api_45_notifications_read_all/query.py), [`view.py`](../../../app/modules/student/api_45_notifications_read_all/view.py).
- View functions khai báo: `mark_all_notifications_read`.
- Validation functions khai báo: không có `validate.py`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
