---
title: "Overview"
order: 2
dd_id: "006"
api_name: "Lấy danh sách khóa học public"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `006` |
| Tên API | `Lấy danh sách khóa học public` |
| Method / endpoint | `GET /api/v1/courses` |
| Route handler | `courses` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_06_courses`](../../../app/modules/guest/api_06_courses/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_06_courses/__init__.py), [`models.py`](../../../app/modules/guest/api_06_courses/models.py), [`query.py`](../../../app/modules/guest/api_06_courses/query.py), [`validate.py`](../../../app/modules/guest/api_06_courses/validate.py), [`view.py`](../../../app/modules/guest/api_06_courses/view.py).
- View functions khai báo: `find_published_courses`, `count_published_courses`, `get_courses`.
- Validation functions khai báo: `validate_course_query`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
