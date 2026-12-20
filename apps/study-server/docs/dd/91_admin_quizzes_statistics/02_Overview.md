---
title: "Overview"
order: 2
dd_id: "091"
api_name: "Xem thống kê quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `091` |
| Tên API | `Xem thống kê quiz` |
| Method / endpoint | `GET /api/v1/admin/quizzes/{quiz_id}/statistics` |
| Route handler | `get_admin_quiz_statistics_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminQuizStatisticsEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/quizzes/{quiz_id}/statistics` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_91_admin_quizzes_statistics`](../../../app/modules/admin/api_91_admin_quizzes_statistics/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/__init__.py), [`models.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/models.py), [`query.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/query.py), [`validate.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/validate.py), [`view.py`](../../../app/modules/admin/api_91_admin_quizzes_statistics/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_decimal_string`, `_valid_count`, `_map_statistics`, `get_admin_quiz_statistics`.
- Validation functions khai báo: `parse_admin_quiz_statistics_id`, `validate_admin_quiz_statistics_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
