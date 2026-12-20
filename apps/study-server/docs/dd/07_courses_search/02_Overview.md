---
title: "Overview"
order: 2
dd_id: "007"
api_name: "Tìm khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `007` |
| Tên API | `Tìm khóa học` |
| Method / endpoint | `GET /api/v1/courses/search` |
| Route handler | `search_courses` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/search` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_07_courses_search`](../../../app/modules/guest/api_07_courses_search/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_07_courses_search/__init__.py), [`models.py`](../../../app/modules/guest/api_07_courses_search/models.py), [`query.py`](../../../app/modules/guest/api_07_courses_search/query.py), [`validate.py`](../../../app/modules/guest/api_07_courses_search/validate.py), [`view.py`](../../../app/modules/guest/api_07_courses_search/view.py).
- View functions khai báo: `find_published_courses_search`, `count_published_courses_search`, `search_courses`.
- Validation functions khai báo: `validate_course_search_query`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
