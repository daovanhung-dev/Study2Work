---
title: "Overview"
order: 2
dd_id: "029"
api_name: "Tạo attempt"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `029` |
| Tên API | `Tạo attempt` |
| Method / endpoint | `POST /api/v1/quizzes/{quiz_id}/attempts` |
| Route handler | `quiz_attempt` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/quizzes/{quiz_id}/attempts` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_29_quizzes_attempts`](../../../app/modules/student/api_29_quizzes_attempts/).
- Module files: [`__init__.py`](../../../app/modules/student/api_29_quizzes_attempts/__init__.py), [`models.py`](../../../app/modules/student/api_29_quizzes_attempts/models.py), [`query.py`](../../../app/modules/student/api_29_quizzes_attempts/query.py), [`validate.py`](../../../app/modules/student/api_29_quizzes_attempts/validate.py), [`view.py`](../../../app/modules/student/api_29_quizzes_attempts/view.py).
- View functions khai báo: `format_iso_timestamp`, `find_quiz`, `find_active_attempt`, `create_quiz_attempt_record`, `create_quiz_attempt`, `_internal_error`.
- Validation functions khai báo: `validate_quiz_id`, `validate_create_attempt_request`, `validation_error`, `quiz_not_found`, `attempt_conflict`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
