---
title: "Overview"
order: 2
dd_id: "074"
api_name: "Lấy chi tiết course quản trị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `074` |
| Tên API | `Lấy chi tiết course quản trị` |
| Method / endpoint | `GET /api/v1/admin/courses/{course_id}` |
| Route handler | `get_admin_course_detail_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminCourseDetailEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/courses/{course_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_74_admin_course_detail`](../../../app/modules/admin/api_74_admin_course_detail/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_74_admin_course_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_74_admin_course_detail/models.py), [`query.py`](../../../app/modules/admin/api_74_admin_course_detail/query.py), [`validate.py`](../../../app/modules/admin/api_74_admin_course_detail/validate.py), [`view.py`](../../../app/modules/admin/api_74_admin_course_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_map_admin_course`, `get_admin_course_detail`.
- Validation functions khai báo: `validate_admin_request`, `parse_admin_course_id`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
