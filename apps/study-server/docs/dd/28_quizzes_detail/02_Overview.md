---
title: "Overview"
order: 2
dd_id: "028"
api_name: "Lấy metadata/câu hỏi được phép hiển thị"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `028` |
| Tên API | `Lấy metadata/câu hỏi được phép hiển thị` |
| Method / endpoint | `GET /api/v1/quizzes/{quiz_id}` |
| Route handler | `quiz_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/quizzes/{quiz_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_28_quizzes_detail`](../../../app/modules/student/api_28_quizzes_detail/).
- Module files: [`__init__.py`](../../../app/modules/student/api_28_quizzes_detail/__init__.py), [`models.py`](../../../app/modules/student/api_28_quizzes_detail/models.py), [`query.py`](../../../app/modules/student/api_28_quizzes_detail/query.py), [`validate.py`](../../../app/modules/student/api_28_quizzes_detail/validate.py), [`view.py`](../../../app/modules/student/api_28_quizzes_detail/view.py).
- View functions khai báo: `format_decimal`, `find_quiz_by_id`, `find_quiz_questions`, `find_quiz_choices`, `get_quiz_detail`, `_internal_error`.
- Validation functions khai báo: `validate_quiz_id`, `validate_quiz_detail_request`, `quiz_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
