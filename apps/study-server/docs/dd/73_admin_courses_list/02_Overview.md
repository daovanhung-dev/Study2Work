---
title: "Overview"
order: 2
dd_id: "073"
api_name: "Lấy danh sách khóa học Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `073` |
| Tên API | `Lấy danh sách khóa học Admin` |
| Method / endpoint | `GET /api/v1/admin/courses` |
| Route handler | `get_admin_courses_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminCoursesEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/courses` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_73_admin_courses_list`](../../../app/modules/admin/api_73_admin_courses_list/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_73_admin_courses_list/__init__.py), [`models.py`](../../../app/modules/admin/api_73_admin_courses_list/models.py), [`query.py`](../../../app/modules/admin/api_73_admin_courses_list/query.py), [`validate.py`](../../../app/modules/admin/api_73_admin_courses_list/validate.py), [`view.py`](../../../app/modules/admin/api_73_admin_courses_list/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_query_parameters`, `_normalize_count_row`, `get_admin_courses`.
- Validation functions khai báo: `validate_admin_request`, `_parse_int64`, `_validation_error`, `validate_admin_courses_query`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
