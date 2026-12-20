---
title: "Overview"
order: 2
dd_id: "027"
api_name: "Tìm bài tiếp theo theo curriculum"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `027` |
| Tên API | `Tìm bài tiếp theo theo curriculum` |
| Method / endpoint | `GET /api/v1/lessons/{lesson_id}/next` |
| Route handler | `next_lesson` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/lessons/{lesson_id}/next` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_27_lessons_next`](../../../app/modules/student/api_27_lessons_next/).
- Module files: [`__init__.py`](../../../app/modules/student/api_27_lessons_next/__init__.py), [`models.py`](../../../app/modules/student/api_27_lessons_next/models.py), [`query.py`](../../../app/modules/student/api_27_lessons_next/query.py), [`validate.py`](../../../app/modules/student/api_27_lessons_next/validate.py), [`view.py`](../../../app/modules/student/api_27_lessons_next/view.py).
- View functions khai báo: `find_current_lesson`, `find_next_lesson`, `get_next_lesson`, `_internal_error`.
- Validation functions khai báo: `validate_lesson_id`, `validate_next_lesson_request`, `lesson_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
