---
title: "Overview"
order: 2
dd_id: "070"
api_name: "Cập nhật thông tin/role Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `070` |
| Tên API | `Cập nhật thông tin/role Conditional` |
| Method / endpoint | `PUT /api/v1/admin/users/{user_id}` |
| Route handler | `update_admin_user_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminUserEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/admin/users/{user_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_70_admin_user_update`](../../../app/modules/admin/api_70_admin_user_update/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_70_admin_user_update/__init__.py), [`models.py`](../../../app/modules/admin/api_70_admin_user_update/models.py), [`query.py`](../../../app/modules/admin/api_70_admin_user_update/query.py), [`validate.py`](../../../app/modules/admin/api_70_admin_user_update/validate.py), [`view.py`](../../../app/modules/admin/api_70_admin_user_update/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_map_updated_user`, `update_admin_user`.
- Validation functions khai báo: `parse_admin_update_user_id`, `validate_admin_user_update_request`, `_normalize_nullable_text`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
