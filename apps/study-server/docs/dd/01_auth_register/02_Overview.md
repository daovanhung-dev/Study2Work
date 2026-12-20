---
title: "Overview"
order: 2
dd_id: "001"
api_name: "Tạo tài khoản mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `001` |
| Tên API | `Tạo tài khoản mới` |
| Method / endpoint | `POST /api/v1/auth/register` |
| Route handler | `register` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/auth/register` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_01_auth_register`](../../../app/modules/guest/api_01_auth_register/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_01_auth_register/__init__.py), [`models.py`](../../../app/modules/guest/api_01_auth_register/models.py), [`query.py`](../../../app/modules/guest/api_01_auth_register/query.py), [`validate.py`](../../../app/modules/guest/api_01_auth_register/validate.py), [`view.py`](../../../app/modules/guest/api_01_auth_register/view.py).
- View functions khai báo: `find_user_by_email`, `insert_user`, `create_user`, `_is_email_unique_violation`.
- Validation functions khai báo: `validate_register_request`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
