---
title: "Overview"
order: 2
dd_id: "080"
api_name: "Phê duyệt nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `080` |
| Tên API | `Phê duyệt nội dung` |
| Method / endpoint | `PATCH /api/v1/admin/content/{content_id}/approve` |
| Route handler | `approve_admin_content_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `ApproveAdminContentEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/admin/content/{content_id}/approve` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_80_admin_content_approve`](../../../app/modules/admin/api_80_admin_content_approve/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_80_admin_content_approve/__init__.py), [`models.py`](../../../app/modules/admin/api_80_admin_content_approve/models.py), [`query.py`](../../../app/modules/admin/api_80_admin_content_approve/query.py), [`validate.py`](../../../app/modules/admin/api_80_admin_content_approve/validate.py), [`view.py`](../../../app/modules/admin/api_80_admin_content_approve/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_invalid_state`, `_rollback_safely`, `_map_approved_content`, `approve_admin_content`.
- Validation functions khai báo: `parse_admin_content_approval_id`, `validate_admin_content_approval_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
