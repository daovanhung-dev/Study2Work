---
title: "Overview"
order: 2
dd_id: "067"
api_name: "Lấy tiến độ Student"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `067` |
| Tên API | `Lấy tiến độ Student` |
| Method / endpoint | `GET /api/v1/mentor/courses/{course_id}/students/{student_id}/progress` |
| Route handler | `get_mentor_student_progress_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorStudentProgressEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/courses/{course_id}/students/{student_id}/progress` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_67_mentor_student_progress`](../../../app/modules/mentor/api_67_mentor_student_progress/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_67_mentor_student_progress/__init__.py), [`models.py`](../../../app/modules/mentor/api_67_mentor_student_progress/models.py), [`query.py`](../../../app/modules/mentor/api_67_mentor_student_progress/query.py), [`validate.py`](../../../app/modules/mentor/api_67_mentor_student_progress/validate.py), [`view.py`](../../../app/modules/mentor/api_67_mentor_student_progress/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_student_row`, `_map_lesson_rows`, `get_mentor_student_progress`.
- Validation functions khai báo: `parse_int64_path_value`.
- Literal role guard tìm thấy trong module: `STUDENT`, `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
