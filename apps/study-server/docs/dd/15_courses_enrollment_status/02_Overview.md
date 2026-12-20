---
title: "Overview"
order: 2
dd_id: "015"
api_name: "Kiểm tra trạng thái enrollment"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `015` |
| Tên API | `Kiểm tra trạng thái enrollment` |
| Method / endpoint | `GET /api/v1/courses/{course_id}/enrollment-status` |
| Route handler | `course_enrollment_status` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/{course_id}/enrollment-status` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_15_courses_enrollment_status`](../../../app/modules/guest/api_15_courses_enrollment_status/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_15_courses_enrollment_status/__init__.py), [`models.py`](../../../app/modules/guest/api_15_courses_enrollment_status/models.py), [`query.py`](../../../app/modules/guest/api_15_courses_enrollment_status/query.py), [`validate.py`](../../../app/modules/guest/api_15_courses_enrollment_status/validate.py), [`view.py`](../../../app/modules/guest/api_15_courses_enrollment_status/view.py).
- View functions khai báo: `find_course_by_id`, `find_enrollment`, `get_enrollment_status`, `_not_found_error`, `_internal_error`.
- Validation functions khai báo: `validate_course_id`, `resolve_student_user_id`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
