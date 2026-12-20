---
title: "Overview"
order: 2
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `025` |
| Tên API | `Lưu vị trí và trạng thái` |
| Method / endpoint | `PATCH /api/v1/lessons/{lesson_id}/progress` |
| Route handler | `lesson_progress` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/lessons/{lesson_id}/progress` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_25_lessons_progress`](../../../app/modules/student/api_25_lessons_progress/).
- Module files: [`__init__.py`](../../../app/modules/student/api_25_lessons_progress/__init__.py), [`models.py`](../../../app/modules/student/api_25_lessons_progress/models.py), [`query.py`](../../../app/modules/student/api_25_lessons_progress/query.py), [`validate.py`](../../../app/modules/student/api_25_lessons_progress/validate.py), [`view.py`](../../../app/modules/student/api_25_lessons_progress/view.py).
- View functions khai báo: `find_lesson_by_id`, `find_active_enrollment`, `find_lesson_progress`, `insert_lesson_progress_state`, `update_lesson_progress_state`, `complete_enrollment_when_course_progress_is_finished`, `_not_found_error`, `_access_denied_error`, `_internal_error`, `update_lesson_progress`.
- Validation functions khai báo: `validate_lesson_progress_request`, `_lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
