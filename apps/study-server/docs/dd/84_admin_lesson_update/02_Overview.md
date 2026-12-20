---
title: "Overview"
order: 2
dd_id: "084"
api_name: "Cập nhật lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `084` |
| Tên API | `Cập nhật lesson` |
| Method / endpoint | `PUT /api/v1/admin/lessons/{lesson_id}` |
| Route handler | `update_admin_lesson_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminLessonEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/admin/lessons/{lesson_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_84_admin_lesson_update`](../../../app/modules/admin/api_84_admin_lesson_update/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_84_admin_lesson_update/__init__.py), [`models.py`](../../../app/modules/admin/api_84_admin_lesson_update/models.py), [`query.py`](../../../app/modules/admin/api_84_admin_lesson_update/query.py), [`validate.py`](../../../app/modules/admin/api_84_admin_lesson_update/validate.py), [`view.py`](../../../app/modules/admin/api_84_admin_lesson_update/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_map_updated_lesson`, `update_admin_lesson`.
- Validation functions khai báo: `validate_admin_lesson_update_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
