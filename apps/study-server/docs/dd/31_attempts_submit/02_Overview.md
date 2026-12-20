---
title: "Overview"
order: 2
dd_id: "031"
api_name: "Khóa attempt và bắt đầu chấm"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `031` |
| Tên API | `Khóa attempt và bắt đầu chấm` |
| Method / endpoint | `POST /api/v1/attempts/{attempt_id}/submit` |
| Route handler | `submit_quiz_attempt` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/attempts/{attempt_id}/submit` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_31_attempts_submit`](../../../app/modules/student/api_31_attempts_submit/).
- Module files: [`__init__.py`](../../../app/modules/student/api_31_attempts_submit/__init__.py), [`models.py`](../../../app/modules/student/api_31_attempts_submit/models.py), [`query.py`](../../../app/modules/student/api_31_attempts_submit/query.py), [`validate.py`](../../../app/modules/student/api_31_attempts_submit/validate.py), [`view.py`](../../../app/modules/student/api_31_attempts_submit/view.py).
- View functions khai báo: `submit_attempt`.
- Validation functions khai báo: `validate_submit_attempt`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
