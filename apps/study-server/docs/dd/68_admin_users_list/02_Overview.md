---
title: "Overview"
order: 2
dd_id: "068"
api_name: "Lấy danh sách user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `068` |
| Tên API | `Lấy danh sách user` |
| Method / endpoint | `GET /api/v1/admin/users` |
| Route handler | `get_admin_users_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminUsersEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/users` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_68_admin_users_list`](../../../app/modules/admin/api_68_admin_users_list/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_68_admin_users_list/__init__.py), [`models.py`](../../../app/modules/admin/api_68_admin_users_list/models.py), [`query.py`](../../../app/modules/admin/api_68_admin_users_list/query.py), [`validate.py`](../../../app/modules/admin/api_68_admin_users_list/validate.py), [`view.py`](../../../app/modules/admin/api_68_admin_users_list/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_map_user_profile`, `_query_parameters`, `get_admin_users`.
- Validation functions khai báo: `validate_admin_request`, `validate_admin_users_query`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
