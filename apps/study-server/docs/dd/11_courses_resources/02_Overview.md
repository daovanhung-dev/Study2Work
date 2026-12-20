---
title: "Overview"
order: 2
dd_id: "011"
api_name: "Lấy danh sách tài nguyên"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `011` |
| Tên API | `Lấy danh sách tài nguyên` |
| Method / endpoint | `GET /api/v1/courses/{course_id}/resources` |
| Route handler | `course_resources` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/{course_id}/resources` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_11_courses_resources`](../../../app/modules/guest/api_11_courses_resources/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_11_courses_resources/__init__.py), [`models.py`](../../../app/modules/guest/api_11_courses_resources/models.py), [`query.py`](../../../app/modules/guest/api_11_courses_resources/query.py), [`validate.py`](../../../app/modules/guest/api_11_courses_resources/validate.py), [`view.py`](../../../app/modules/guest/api_11_courses_resources/view.py).
- View functions khai báo: `find_published_course`, `find_course_resources`, `get_course_resources`, `_not_found_error`, `_internal_error`.
- Validation functions khai báo: `validate_course_id`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
