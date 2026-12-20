---
title: "Overview"
order: 2
dd_id: "020"
api_name: "Lấy danh sách khóa học đã đăng ký"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `020` |
| Tên API | `Lấy danh sách khóa học đã đăng ký` |
| Method / endpoint | `GET /api/v1/users/me/courses` |
| Route handler | `user_courses` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me/courses` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_20_users_me_courses`](../../../app/modules/student/api_20_users_me_courses/).
- Module files: [`__init__.py`](../../../app/modules/student/api_20_users_me_courses/__init__.py), [`models.py`](../../../app/modules/student/api_20_users_me_courses/models.py), [`query.py`](../../../app/modules/student/api_20_users_me_courses/query.py), [`validate.py`](../../../app/modules/student/api_20_users_me_courses/validate.py), [`view.py`](../../../app/modules/student/api_20_users_me_courses/view.py).
- View functions khai báo: `get_user_courses`.
- Validation functions khai báo: `validate_courses_request`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
