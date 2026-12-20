---
title: "Overview"
order: 2
dd_id: "071"
api_name: "Khóa/mở khóa user Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `071` |
| Tên API | `Khóa/mở khóa user Conditional` |
| Method / endpoint | `PATCH /api/v1/admin/users/{user_id}/status` |
| Route handler | `update_admin_user_status_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminUserStatusEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/admin/users/{user_id}/status` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_71_admin_user_status`](../../../app/modules/admin/api_71_admin_user_status/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_71_admin_user_status/__init__.py), [`models.py`](../../../app/modules/admin/api_71_admin_user_status/models.py), [`query.py`](../../../app/modules/admin/api_71_admin_user_status/query.py), [`validate.py`](../../../app/modules/admin/api_71_admin_user_status/validate.py), [`view.py`](../../../app/modules/admin/api_71_admin_user_status/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_unsupported_current_status`, `_rollback_safely`, `_map_user_profile`, `update_admin_user_status`.
- Validation functions khai báo: `parse_admin_status_user_id`, `validate_admin_user_status_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
