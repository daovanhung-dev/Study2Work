---
title: "Overview"
order: 2
dd_id: "038"
api_name: "Lấy achievement/badge nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `038` |
| Tên API | `Lấy achievement/badge nếu có` |
| Method / endpoint | `GET /api/v1/users/me/achievements` |
| Route handler | `user_achievements` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me/achievements` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_38_users_me_achievements`](../../../app/modules/student/api_38_users_me_achievements/).
- Module files: [`__init__.py`](../../../app/modules/student/api_38_users_me_achievements/__init__.py), [`models.py`](../../../app/modules/student/api_38_users_me_achievements/models.py), [`query.py`](../../../app/modules/student/api_38_users_me_achievements/query.py), [`validate.py`](../../../app/modules/student/api_38_users_me_achievements/validate.py), [`view.py`](../../../app/modules/student/api_38_users_me_achievements/view.py).
- View functions khai báo: `get_achievements`.
- Validation functions khai báo: `validate_achievements_request`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
