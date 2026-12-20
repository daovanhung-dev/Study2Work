---
title: "Overview"
order: 2
dd_id: "058"
api_name: "Lấy support requests"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `058` |
| Tên API | `Lấy support requests` |
| Method / endpoint | `GET /api/v1/mentor/support/requests` |
| Route handler | `get_mentor_support_requests_list` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorSupportRequestsEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/support/requests` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_58_mentor_support_requests`](../../../app/modules/mentor/api_58_mentor_support_requests/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_58_mentor_support_requests/__init__.py), [`models.py`](../../../app/modules/mentor/api_58_mentor_support_requests/models.py), [`query.py`](../../../app/modules/mentor/api_58_mentor_support_requests/query.py), [`view.py`](../../../app/modules/mentor/api_58_mentor_support_requests/view.py).
- View functions khai báo: `_internal_error`, `_access_denied`, `_rollback_safely`, `_map_requests`, `_append_messages`, `get_mentor_support_requests`.
- Validation functions khai báo: không có `validate.py`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
