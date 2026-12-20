---
title: "Overview"
order: 2
dd_id: "062"
api_name: "Lấy tập người nhận"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `062` |
| Tên API | `Lấy tập người nhận` |
| Method / endpoint | `GET /api/v1/mentor/courses/{course_id}/students` |
| Route handler | `get_mentor_course_students_list` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorCourseStudentsEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/courses/{course_id}/students` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_62_mentor_course_students`](../../../app/modules/mentor/api_62_mentor_course_students/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_62_mentor_course_students/__init__.py), [`models.py`](../../../app/modules/mentor/api_62_mentor_course_students/models.py), [`query.py`](../../../app/modules/mentor/api_62_mentor_course_students/query.py), [`validate.py`](../../../app/modules/mentor/api_62_mentor_course_students/validate.py), [`view.py`](../../../app/modules/mentor/api_62_mentor_course_students/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_students`, `get_mentor_course_students`.
- Validation functions khai báo: `parse_course_id`.
- Literal role guard tìm thấy trong module: `STUDENT`, `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
