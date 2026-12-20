---
title: "Overview"
order: 2
dd_id: "059"
api_name: "Lấy nội dung request/thread"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `059` |
| Tên API | `Lấy nội dung request/thread` |
| Method / endpoint | `GET /api/v1/mentor/support/{request_id}` |
| Route handler | `get_mentor_support_request_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorSupportRequestEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/support/{request_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_59_mentor_support_request_detail`](../../../app/modules/mentor/api_59_mentor_support_request_detail/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/models.py), [`query.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `get_mentor_support_request`.
- Validation functions khai báo: `parse_support_request_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
