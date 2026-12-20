---
title: "Overview"
order: 2
dd_id: "022"
api_name: "Kiểm tra quyền truy cập lesson"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `022` |
| Tên API | `Kiểm tra quyền truy cập lesson` |
| Method / endpoint | `GET /api/v1/lessons/{lesson_id}/access` |
| Route handler | `lesson_access` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/lessons/{lesson_id}/access` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_22_lessons_access`](../../../app/modules/student/api_22_lessons_access/).
- Module files: [`__init__.py`](../../../app/modules/student/api_22_lessons_access/__init__.py), [`models.py`](../../../app/modules/student/api_22_lessons_access/models.py), [`query.py`](../../../app/modules/student/api_22_lessons_access/query.py), [`validate.py`](../../../app/modules/student/api_22_lessons_access/validate.py), [`view.py`](../../../app/modules/student/api_22_lessons_access/view.py).
- View functions khai báo: `find_lesson_by_id`, `find_active_enrollment`, `_not_found_error`, `_access_denied_error`, `_internal_error`, `check_lesson_access`.
- Validation functions khai báo: `validate_lesson_access_request`, `_lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
