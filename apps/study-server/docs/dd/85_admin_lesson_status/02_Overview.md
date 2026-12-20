---
title: "Overview"
order: 2
dd_id: "085"
api_name: "Đổi trạng thái lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `085` |
| Tên API | `Đổi trạng thái lesson` |
| Method / endpoint | `PATCH /api/v1/admin/lessons/{lesson_id}/status` |
| Route handler | `update_admin_lesson_status_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminLessonStatusEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/admin/lessons/{lesson_id}/status` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_85_admin_lesson_status`](../../../app/modules/admin/api_85_admin_lesson_status/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_85_admin_lesson_status/__init__.py), [`models.py`](../../../app/modules/admin/api_85_admin_lesson_status/models.py), [`query.py`](../../../app/modules/admin/api_85_admin_lesson_status/query.py), [`validate.py`](../../../app/modules/admin/api_85_admin_lesson_status/validate.py), [`view.py`](../../../app/modules/admin/api_85_admin_lesson_status/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_invalid_state`, `_rollback_safely`, `_map_lesson`, `update_admin_lesson_status`.
- Validation functions khai báo: `validate_admin_lesson_status_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
