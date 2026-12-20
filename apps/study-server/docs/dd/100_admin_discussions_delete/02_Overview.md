---
title: "Overview"
order: 2
dd_id: "100"
api_name: "Xóa discussion theo policy"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `100` |
| Tên API | `Xóa discussion theo policy` |
| Method / endpoint | `DELETE /api/v1/admin/discussions/{discussion_id}` |
| Route handler | `delete_admin_discussion_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `DeleteAdminDiscussionEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`DELETE /api/v1/admin/discussions/{discussion_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_100_admin_discussions_delete`](../../../app/modules/admin/api_100_admin_discussions_delete/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_100_admin_discussions_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_100_admin_discussions_delete/models.py), [`query.py`](../../../app/modules/admin/api_100_admin_discussions_delete/query.py), [`validate.py`](../../../app/modules/admin/api_100_admin_discussions_delete/validate.py), [`view.py`](../../../app/modules/admin/api_100_admin_discussions_delete/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `delete_admin_discussion`.
- Validation functions khai báo: `validate_delete_admin_discussion_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
