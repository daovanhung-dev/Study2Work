---
title: "Overview"
order: 2
dd_id: "009"
api_name: "Lấy chương/bài học public"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `009` |
| Tên API | `Lấy chương/bài học public` |
| Method / endpoint | `GET /api/v1/courses/{course_id}/curriculum` |
| Route handler | `course_curriculum` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/{course_id}/curriculum` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_09_courses_curriculum`](../../../app/modules/guest/api_09_courses_curriculum/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_09_courses_curriculum/__init__.py), [`models.py`](../../../app/modules/guest/api_09_courses_curriculum/models.py), [`query.py`](../../../app/modules/guest/api_09_courses_curriculum/query.py), [`validate.py`](../../../app/modules/guest/api_09_courses_curriculum/validate.py), [`view.py`](../../../app/modules/guest/api_09_courses_curriculum/view.py).
- View functions khai báo: `find_published_course`, `find_published_lessons`, `_course_not_found_error`, `_internal_error`, `get_course_curriculum`.
- Validation functions khai báo: `validate_course_id`, `parse_course_id`, `_course_not_found_error`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
