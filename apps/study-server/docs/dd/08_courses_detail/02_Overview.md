---
title: "Overview"
order: 2
dd_id: "008"
api_name: "Lấy thông tin khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `008` |
| Tên API | `Lấy thông tin khóa học` |
| Method / endpoint | `GET /api/v1/courses/{course_id}` |
| Route handler | `course_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/{course_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_08_courses_detail`](../../../app/modules/guest/api_08_courses_detail/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_08_courses_detail/__init__.py), [`models.py`](../../../app/modules/guest/api_08_courses_detail/models.py), [`query.py`](../../../app/modules/guest/api_08_courses_detail/query.py), [`validate.py`](../../../app/modules/guest/api_08_courses_detail/validate.py), [`view.py`](../../../app/modules/guest/api_08_courses_detail/view.py).
- View functions khai báo: `find_published_course_detail`, `_course_not_found_error`, `get_course_detail`.
- Validation functions khai báo: `validate_course_id`, `parse_course_id`, `_course_not_found_error`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
