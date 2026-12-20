---
title: "Overview"
order: 2
dd_id: "040"
api_name: "Tạo topic/câu hỏi mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `040` |
| Tên API | `Tạo topic/câu hỏi mới` |
| Method / endpoint | `POST /api/v1/discussions` |
| Route handler | `create_student_discussion` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/discussions` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_40_discussions_create`](../../../app/modules/student/api_40_discussions_create/).
- Module files: [`__init__.py`](../../../app/modules/student/api_40_discussions_create/__init__.py), [`models.py`](../../../app/modules/student/api_40_discussions_create/models.py), [`query.py`](../../../app/modules/student/api_40_discussions_create/query.py), [`validate.py`](../../../app/modules/student/api_40_discussions_create/validate.py), [`view.py`](../../../app/modules/student/api_40_discussions_create/view.py).
- View functions khai báo: `create_discussion`, `_internal_error`.
- Validation functions khai báo: `validate_create_discussion`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
