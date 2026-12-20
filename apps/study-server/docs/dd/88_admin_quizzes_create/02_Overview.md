---
title: "Overview"
order: 2
dd_id: "088"
api_name: "Tạo quiz mới"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `088` |
| Tên API | `Tạo quiz mới` |
| Method / endpoint | `POST /api/v1/admin/quizzes` |
| Route handler | `create_admin_quiz_endpoint` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `CreateAdminQuizEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/admin/quizzes` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_88_admin_quizzes_create`](../../../app/modules/admin/api_88_admin_quizzes_create/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_88_admin_quizzes_create/__init__.py), [`models.py`](../../../app/modules/admin/api_88_admin_quizzes_create/models.py), [`query.py`](../../../app/modules/admin/api_88_admin_quizzes_create/query.py), [`validate.py`](../../../app/modules/admin/api_88_admin_quizzes_create/validate.py), [`view.py`](../../../app/modules/admin/api_88_admin_quizzes_create/view.py).
- View functions khai báo: `_internal_error`, `_course_not_found`, `_rollback_safely`, `_decimal_string`, `_valid_id`, `_map_choice_row`, `_map_question_row`, `_map_quiz_row`, `create_admin_quiz`.
- Validation functions khai báo: `_validation_response`, `_field_errors`, `_score_fits_legacy_numeric`, `validate_create_admin_quiz_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
