---
title: "Overview"
order: 2
dd_id: "051"
api_name: "Cập nhật nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `051` |
| Tên API | `Cập nhật nội dung Mentor` |
| Method / endpoint | `PUT /api/v1/mentor/content/{content_id}` |
| Route handler | `update_mentor_content` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `UpdateContentEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/mentor/content/{content_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_51_mentor_content_update`](../../../app/modules/mentor/api_51_mentor_content_update/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_51_mentor_content_update/__init__.py), [`models.py`](../../../app/modules/mentor/api_51_mentor_content_update/models.py), [`query.py`](../../../app/modules/mentor/api_51_mentor_content_update/query.py), [`validate.py`](../../../app/modules/mentor/api_51_mentor_content_update/validate.py), [`view.py`](../../../app/modules/mentor/api_51_mentor_content_update/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_updated_content`, `update_content`.
- Validation functions khai báo: `parse_content_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
