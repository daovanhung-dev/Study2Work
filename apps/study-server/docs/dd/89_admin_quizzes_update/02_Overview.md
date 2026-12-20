---
title: "Overview"
order: 2
dd_id: "089"
api_name: "Cập nhật quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `089` |
| Tên API | `Cập nhật quiz` |
| Method / endpoint | `PUT /api/v1/admin/quizzes/{quiz_id}` |
| Route handler | `update_admin_quiz_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateAdminQuizEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/admin/quizzes/{quiz_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_89_admin_quizzes_update`](../../../app/modules/admin/api_89_admin_quizzes_update/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_89_admin_quizzes_update/__init__.py), [`models.py`](../../../app/modules/admin/api_89_admin_quizzes_update/models.py), [`query.py`](../../../app/modules/admin/api_89_admin_quizzes_update/query.py), [`validate.py`](../../../app/modules/admin/api_89_admin_quizzes_update/validate.py), [`view.py`](../../../app/modules/admin/api_89_admin_quizzes_update/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_history_conflict`, `_course_not_found`, `_rollback_safely`, `_valid_id`, `_locked_ids`, `_returned_ids_match`, `_decimal_string`, `_map_choice`, `_map_question_set`, `_map_quiz`, `update_admin_quiz`.
- Validation functions khai báo: `parse_admin_quiz_id`, `validate_admin_quiz_update_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
