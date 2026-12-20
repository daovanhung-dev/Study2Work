---
title: "Overview"
order: 2
dd_id: "021"
api_name: "Lấy tiến độ tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `021` |
| Tên API | `Lấy tiến độ tổng hợp` |
| Method / endpoint | `GET /api/v1/users/me/progress` |
| Route handler | `user_progress` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me/progress` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_21_users_me_progress`](../../../app/modules/student/api_21_users_me_progress/).
- Module files: [`__init__.py`](../../../app/modules/student/api_21_users_me_progress/__init__.py), [`models.py`](../../../app/modules/student/api_21_users_me_progress/models.py), [`query.py`](../../../app/modules/student/api_21_users_me_progress/query.py), [`validate.py`](../../../app/modules/student/api_21_users_me_progress/validate.py), [`view.py`](../../../app/modules/student/api_21_users_me_progress/view.py).
- View functions khai báo: `find_current_user`, `_authentication_error`, `_internal_error`, `get_user_progress`.
- Validation functions khai báo: `validate_progress_request`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
