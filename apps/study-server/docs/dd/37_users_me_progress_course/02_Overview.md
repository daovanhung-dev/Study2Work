---
title: "Overview"
order: 2
dd_id: "037"
api_name: "Lấy tiến độ chi tiết course"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `037` |
| Tên API | `Lấy tiến độ chi tiết course` |
| Method / endpoint | `GET /api/v1/users/me/progress/{course_id}` |
| Route handler | `course_progress_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/users/me/progress/{course_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_37_users_me_progress_course`](../../../app/modules/student/api_37_users_me_progress_course/).
- Module files: [`__init__.py`](../../../app/modules/student/api_37_users_me_progress_course/__init__.py), [`models.py`](../../../app/modules/student/api_37_users_me_progress_course/models.py), [`query.py`](../../../app/modules/student/api_37_users_me_progress_course/query.py), [`validate.py`](../../../app/modules/student/api_37_users_me_progress_course/validate.py), [`view.py`](../../../app/modules/student/api_37_users_me_progress_course/view.py).
- View functions khai báo: `get_course_progress`.
- Validation functions khai báo: `validate_course_progress_request`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
