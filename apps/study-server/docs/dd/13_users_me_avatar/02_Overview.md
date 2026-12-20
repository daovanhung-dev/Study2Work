---
title: "Overview"
order: 2
dd_id: "013"
api_name: "Upload avatar nếu có"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `013` |
| Tên API | `Upload avatar nếu có` |
| Method / endpoint | `POST /api/v1/users/me/avatar` |
| Route handler | `upload_current_user_avatar` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/users/me/avatar` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_13_users_me_avatar`](../../../app/modules/student/api_13_users_me_avatar/).
- Module files: [`__init__.py`](../../../app/modules/student/api_13_users_me_avatar/__init__.py), [`models.py`](../../../app/modules/student/api_13_users_me_avatar/models.py), [`validate.py`](../../../app/modules/student/api_13_users_me_avatar/validate.py), [`view.py`](../../../app/modules/student/api_13_users_me_avatar/view.py).
- View functions khai báo: `upload_avatar`.
- Validation functions khai báo: `parse_avatar_data_url`, `validate_avatar_upload_request`, `_signature_matches`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
