---
title: "Overview"
order: 2
dd_id: "050"
api_name: "Tạo nội dung mới Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `050` |
| Tên API | `Tạo nội dung mới Conditional` |
| Method / endpoint | `POST /api/v1/mentor/content` |
| Route handler | `create_mentor_content` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `CreateContentEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/content` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_50_mentor_content_create`](../../../app/modules/mentor/api_50_mentor_content_create/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_50_mentor_content_create/__init__.py), [`models.py`](../../../app/modules/mentor/api_50_mentor_content_create/models.py), [`query.py`](../../../app/modules/mentor/api_50_mentor_content_create/query.py), [`view.py`](../../../app/modules/mentor/api_50_mentor_content_create/view.py).
- View functions khai báo: `_internal_error`, `_access_denied`, `_rollback_safely`, `_map_inserted_content`, `create_content`.
- Validation functions khai báo: không có `validate.py`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
