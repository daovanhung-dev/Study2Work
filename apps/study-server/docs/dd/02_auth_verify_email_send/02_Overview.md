---
title: "Overview"
order: 2
dd_id: "002"
api_name: "Gửi mã/link xác thực email"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `002` |
| Tên API | `Gửi mã/link xác thực email` |
| Method / endpoint | `POST /api/v1/auth/verify-email/send` |
| Route handler | `send_verification_email` |
| HTTP success status khai báo tại route | `202` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/auth/verify-email/send` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_02_auth_verify_email_send`](../../../app/modules/guest/api_02_auth_verify_email_send/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_02_auth_verify_email_send/__init__.py), [`models.py`](../../../app/modules/guest/api_02_auth_verify_email_send/models.py), [`validate.py`](../../../app/modules/guest/api_02_auth_verify_email_send/validate.py), [`view.py`](../../../app/modules/guest/api_02_auth_verify_email_send/view.py).
- View functions khai báo: `send_verification_email`.
- Validation functions khai báo: `validate_verify_email_request`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
