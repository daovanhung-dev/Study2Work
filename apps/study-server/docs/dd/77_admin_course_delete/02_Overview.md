---
title: "Overview"
order: 2
dd_id: "077"
api_name: "Xóa khóa học Admin theo policy AC-32"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `077` |
| Tên API | `Xóa khóa học Admin theo policy AC-32` |
| Method / endpoint | `DELETE /api/v1/admin/courses/{course_id}` |
| Route handler | `delete_admin_course_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `DeleteAdminCourseEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`DELETE /api/v1/admin/courses/{course_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_77_admin_course_delete`](../../../app/modules/admin/api_77_admin_course_delete/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_77_admin_course_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_77_admin_course_delete/models.py), [`query.py`](../../../app/modules/admin/api_77_admin_course_delete/query.py), [`validate.py`](../../../app/modules/admin/api_77_admin_course_delete/validate.py), [`view.py`](../../../app/modules/admin/api_77_admin_course_delete/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_dependency_conflict`, `_rollback_safely`, `_map_delete_result`, `delete_admin_course`.
- Validation functions khai báo: `parse_admin_course_delete_id`, `validate_admin_course_delete_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
