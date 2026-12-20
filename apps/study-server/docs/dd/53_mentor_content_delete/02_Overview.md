---
title: "Overview"
order: 2
dd_id: "053"
api_name: "Xóa nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `053` |
| Tên API | `Xóa nội dung Mentor` |
| Method / endpoint | `DELETE /api/v1/mentor/content/{content_id}` |
| Route handler | `delete_mentor_content` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `DeleteContentEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`DELETE /api/v1/mentor/content/{content_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_53_mentor_content_delete`](../../../app/modules/mentor/api_53_mentor_content_delete/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_53_mentor_content_delete/__init__.py), [`models.py`](../../../app/modules/mentor/api_53_mentor_content_delete/models.py), [`query.py`](../../../app/modules/mentor/api_53_mentor_content_delete/query.py), [`validate.py`](../../../app/modules/mentor/api_53_mentor_content_delete/validate.py), [`view.py`](../../../app/modules/mentor/api_53_mentor_content_delete/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_validation_error`, `_rollback_safely`, `_valid_content_projection`, `_map_delete_result`, `delete_content`.
- Validation functions khai báo: `parse_content_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
