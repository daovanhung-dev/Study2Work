---
title: "Overview"
order: 2
dd_id: "004"
api_name: "Lấy hồ sơ người dùng hiện tại"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `004` |
| Tên API | `Lấy hồ sơ người dùng hiện tại` |
| Method / endpoint | `GET /api/v1/users/me` |
| Route handler | `current_user` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_04_users_me`](../../../app/modules/student/api_04_users_me/).
- Module files: [`__init__.py`](../../../app/modules/student/api_04_users_me/__init__.py), [`models.py`](../../../app/modules/student/api_04_users_me/models.py), [`query.py`](../../../app/modules/student/api_04_users_me/query.py), [`view.py`](../../../app/modules/student/api_04_users_me/view.py).
- View functions khai báo: `find_current_user`, `get_current_user`, `_authentication_error`, `_internal_error`.
- Validation functions khai báo: không có `validate.py`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
