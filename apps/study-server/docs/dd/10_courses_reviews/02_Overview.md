---
title: "Overview"
order: 2
dd_id: "010"
api_name: "Lấy đánh giá khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `010` |
| Tên API | `Lấy đánh giá khóa học` |
| Method / endpoint | `GET /api/v1/courses/{course_id}/reviews` |
| Route handler | `course_reviews` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/courses/{course_id}/reviews` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_10_courses_reviews`](../../../app/modules/guest/api_10_courses_reviews/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_10_courses_reviews/__init__.py), [`models.py`](../../../app/modules/guest/api_10_courses_reviews/models.py), [`query.py`](../../../app/modules/guest/api_10_courses_reviews/query.py), [`validate.py`](../../../app/modules/guest/api_10_courses_reviews/validate.py), [`view.py`](../../../app/modules/guest/api_10_courses_reviews/view.py).
- View functions khai báo: `find_published_course`, `find_course_reviews`, `find_review_replies`, `count_course_reviews`, `get_course_reviews`.
- Validation functions khai báo: `validate_course_reviews_request`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
