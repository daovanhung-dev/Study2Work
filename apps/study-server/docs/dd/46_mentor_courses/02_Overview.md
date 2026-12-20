---
title: "Overview"
order: 2
dd_id: "046"
api_name: "Lấy course Mentor được quản lý"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `046` |
| Tên API | `Lấy course Mentor được quản lý` |
| Method / endpoint | `GET /api/v1/mentor/courses` |
| Route handler | `mentor_courses` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/courses` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_46_mentor_courses`](../../../app/modules/mentor/api_46_mentor_courses/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_46_mentor_courses/__init__.py), [`models.py`](../../../app/modules/mentor/api_46_mentor_courses/models.py), [`query.py`](../../../app/modules/mentor/api_46_mentor_courses/query.py), [`validate.py`](../../../app/modules/mentor/api_46_mentor_courses/validate.py), [`view.py`](../../../app/modules/mentor/api_46_mentor_courses/view.py).
- View functions khai báo: `find_owned_courses`, `count_owned_courses`, `get_mentor_courses`.
- Validation functions khai báo: `validate_mentor_request`, `validate_mentor_courses_query`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
