---
title: "Overview"
order: 2
dd_id: "023"
api_name: "Khởi tạo/lưu lần bắt đầu học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `023` |
| Tên API | `Khởi tạo/lưu lần bắt đầu học` |
| Method / endpoint | `POST /api/v1/lessons/{lesson_id}/start` |
| Route handler | `lesson_start` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/lessons/{lesson_id}/start` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_23_lessons_start`](../../../app/modules/student/api_23_lessons_start/).
- Module files: [`__init__.py`](../../../app/modules/student/api_23_lessons_start/__init__.py), [`models.py`](../../../app/modules/student/api_23_lessons_start/models.py), [`query.py`](../../../app/modules/student/api_23_lessons_start/query.py), [`validate.py`](../../../app/modules/student/api_23_lessons_start/validate.py), [`view.py`](../../../app/modules/student/api_23_lessons_start/view.py).
- View functions khai báo: `find_lesson_by_id`, `find_active_enrollment`, `upsert_lesson_progress`, `_not_found_error`, `_access_denied_error`, `_internal_error`, `start_lesson`.
- Validation functions khai báo: `validate_lesson_start_request`, `_lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
