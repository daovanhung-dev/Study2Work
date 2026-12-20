---
title: "Overview"
order: 2
dd_id: "052"
api_name: "Publish/unpublish nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `052` |
| Tên API | `Publish/unpublish nội dung Mentor` |
| Method / endpoint | `PATCH /api/v1/mentor/content/{content_id}/publish` |
| Route handler | `publish_mentor_content` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `PublishContentEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PATCH /api/v1/mentor/content/{content_id}/publish` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_52_mentor_content_publish`](../../../app/modules/mentor/api_52_mentor_content_publish/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_52_mentor_content_publish/__init__.py), [`models.py`](../../../app/modules/mentor/api_52_mentor_content_publish/models.py), [`query.py`](../../../app/modules/mentor/api_52_mentor_content_publish/query.py), [`validate.py`](../../../app/modules/mentor/api_52_mentor_content_publish/validate.py), [`view.py`](../../../app/modules/mentor/api_52_mentor_content_publish/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_validation_error`, `_rollback_safely`, `_valid_current_projection`, `_map_content`, `publish_content`.
- Validation functions khai báo: `parse_content_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
