---
title: "Overview"
order: 2
dd_id: "032"
api_name: "Lấy điểm/kết quả được phép xem"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `032` |
| Tên API | `Lấy điểm/kết quả được phép xem` |
| Method / endpoint | `GET /api/v1/attempts/{attempt_id}/result` |
| Route handler | `attempt_result` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/attempts/{attempt_id}/result` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_32_attempts_result`](../../../app/modules/student/api_32_attempts_result/).
- Module files: [`__init__.py`](../../../app/modules/student/api_32_attempts_result/__init__.py), [`models.py`](../../../app/modules/student/api_32_attempts_result/models.py), [`query.py`](../../../app/modules/student/api_32_attempts_result/query.py), [`validate.py`](../../../app/modules/student/api_32_attempts_result/validate.py), [`view.py`](../../../app/modules/student/api_32_attempts_result/view.py).
- View functions khai báo: `find_attempt_result`, `find_attempt_answers`, `_internal_error`, `_build_attempt_result`, `get_attempt_result`.
- Validation functions khai báo: `validate_attempt_result_request`, `validate_attempt_id`, `attempt_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
