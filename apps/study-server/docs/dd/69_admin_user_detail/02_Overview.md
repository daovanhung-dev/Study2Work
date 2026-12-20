---
title: "Overview"
order: 2
dd_id: "069"
api_name: "Lấy chi tiết user"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `069` |
| Tên API | `Lấy chi tiết user` |
| Method / endpoint | `GET /api/v1/admin/users/{user_id}` |
| Route handler | `get_admin_user_detail_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminUserEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/users/{user_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_69_admin_user_detail`](../../../app/modules/admin/api_69_admin_user_detail/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_69_admin_user_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_69_admin_user_detail/models.py), [`query.py`](../../../app/modules/admin/api_69_admin_user_detail/query.py), [`validate.py`](../../../app/modules/admin/api_69_admin_user_detail/validate.py), [`view.py`](../../../app/modules/admin/api_69_admin_user_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_map_user_profile`, `get_admin_user`.
- Validation functions khai báo: `validate_admin_request`, `parse_admin_user_id`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
