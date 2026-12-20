---
title: "Overview"
order: 2
dd_id: "087"
api_name: "Lấy danh sách quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `087` |
| Tên API | `Lấy danh sách quiz` |
| Method / endpoint | `GET /api/v1/admin/quizzes` |
| Route handler | `get_admin_quizzes_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminQuizzesEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/quizzes` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_87_admin_quizzes_list`](../../../app/modules/admin/api_87_admin_quizzes_list/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_87_admin_quizzes_list/__init__.py), [`models.py`](../../../app/modules/admin/api_87_admin_quizzes_list/models.py), [`query.py`](../../../app/modules/admin/api_87_admin_quizzes_list/query.py), [`validate.py`](../../../app/modules/admin/api_87_admin_quizzes_list/validate.py), [`view.py`](../../../app/modules/admin/api_87_admin_quizzes_list/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_query_parameters`, `_normalize_count_row`, `_decimal_string`, `_map_quiz_row`, `_map_quiz_page`, `get_admin_quizzes`.
- Validation functions khai báo: `_parse_signed_integer`, `_validation_error`, `validate_admin_quizzes_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
