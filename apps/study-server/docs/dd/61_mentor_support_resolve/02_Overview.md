---
title: "Overview"
order: 2
dd_id: "061"
api_name: "Đóng yêu cầu hỗ trợ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `061` |
| Tên API | `Đóng yêu cầu hỗ trợ` |
| Method / endpoint | `PATCH /api/v1/mentor/support/{request_id}/resolve` |
| Route handler | `patch_mentor_support_resolve` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `ResolveMentorSupportRequestEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/mentor/support/{request_id}/resolve` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_61_mentor_support_resolve`](../../../app/modules/mentor/api_61_mentor_support_resolve/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/__init__.py), [`models.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/models.py), [`query.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/query.py), [`validate.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/validate.py), [`view.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_invalid_state`, `_rollback_safely`, `_update_result_is_valid`, `_load_resolved_response`, `resolve_mentor_support_request`.
- Validation functions khai báo: `parse_support_request_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
