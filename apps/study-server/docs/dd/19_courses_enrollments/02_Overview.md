---
title: "Overview"
order: 2
dd_id: "019"
api_name: "Tạo quyền học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `019` |
| Tên API | `Tạo quyền học` |
| Method / endpoint | `POST /api/v1/courses/{course_id}/enrollments` |
| Route handler | `create_enrollment_endpoint` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/courses/{course_id}/enrollments` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_19_courses_enrollments`](../../../app/modules/student/api_19_courses_enrollments/).
- Module files: [`__init__.py`](../../../app/modules/student/api_19_courses_enrollments/__init__.py), [`models.py`](../../../app/modules/student/api_19_courses_enrollments/models.py), [`query.py`](../../../app/modules/student/api_19_courses_enrollments/query.py), [`validate.py`](../../../app/modules/student/api_19_courses_enrollments/validate.py), [`view.py`](../../../app/modules/student/api_19_courses_enrollments/view.py).
- View functions khai báo: `create_enrollment`, `_internal_error`.
- Validation functions khai báo: `validate_enrollment_request`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
