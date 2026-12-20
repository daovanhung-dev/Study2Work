---
title: "Overview"
order: 2
dd_id: "099"
api_name: "Điều chỉnh trạng thái kiểm duyệt discussion"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `099` |
| Tên API | `Điều chỉnh trạng thái kiểm duyệt discussion` |
| Method / endpoint | `PATCH /api/v1/admin/discussions/{discussion_id}/moderate` |
| Route handler | `moderate_admin_discussion_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `ModerateDiscussionEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/admin/discussions/{discussion_id}/moderate` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_99_admin_discussions_moderate`](../../../app/modules/admin/api_99_admin_discussions_moderate/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/__init__.py), [`models.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/models.py), [`query.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/query.py), [`validate.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/validate.py), [`view.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_not_found`, `_map_page`, `moderate_admin_discussion`.
- Validation functions khai báo: `_invalid_request`, `_model_errors`, `validate_moderate_discussion_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
