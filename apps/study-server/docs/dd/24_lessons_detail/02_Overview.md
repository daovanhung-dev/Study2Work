---
title: "Overview"
order: 2
dd_id: "024"
api_name: "Nạp nội dung bài học / Lấy nội dung chính"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `024` |
| Tên API | `Nạp nội dung bài học / Lấy nội dung chính` |
| Method / endpoint | `GET /api/v1/lessons/{lesson_id}` |
| Route handler | `lesson_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/lessons/{lesson_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_24_lessons_detail`](../../../app/modules/student/api_24_lessons_detail/).
- Module files: [`__init__.py`](../../../app/modules/student/api_24_lessons_detail/__init__.py), [`models.py`](../../../app/modules/student/api_24_lessons_detail/models.py), [`query.py`](../../../app/modules/student/api_24_lessons_detail/query.py), [`validate.py`](../../../app/modules/student/api_24_lessons_detail/validate.py), [`view.py`](../../../app/modules/student/api_24_lessons_detail/view.py).
- View functions khai báo: `find_lesson_with_course`, `find_active_enrollment`, `_not_found_error`, `_access_denied_error`, `_internal_error`, `get_lesson_detail`.
- Validation functions khai báo: `validate_lesson_detail_request`, `_lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
