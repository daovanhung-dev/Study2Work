---
title: "Overview"
order: 2
dd_id: "026"
api_name: "Lấy tài nguyên đính kèm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `026` |
| Tên API | `Lấy tài nguyên đính kèm` |
| Method / endpoint | `GET /api/v1/lessons/{lesson_id}/resources` |
| Route handler | `lesson_resources` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/lessons/{lesson_id}/resources` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_26_lessons_resources`](../../../app/modules/student/api_26_lessons_resources/).
- Module files: [`__init__.py`](../../../app/modules/student/api_26_lessons_resources/__init__.py), [`models.py`](../../../app/modules/student/api_26_lessons_resources/models.py), [`query.py`](../../../app/modules/student/api_26_lessons_resources/query.py), [`validate.py`](../../../app/modules/student/api_26_lessons_resources/validate.py), [`view.py`](../../../app/modules/student/api_26_lessons_resources/view.py).
- View functions khai báo: `find_published_lesson`, `find_lesson_resources`, `get_lesson_resources`, `_internal_error`, `_access_denied`.
- Validation functions khai báo: `validate_lesson_id`, `validate_lesson_resources_request`, `lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
