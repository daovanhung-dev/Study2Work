---
title: "Overview"
order: 2
dd_id: "079"
api_name: "Lấy chi tiết content và metadata review"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `079` |
| Tên API | `Lấy chi tiết content và metadata review` |
| Method / endpoint | `GET /api/v1/admin/content/{content_id}` |
| Route handler | `get_admin_content_detail_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminContentEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/content/{content_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_79_admin_content_detail`](../../../app/modules/admin/api_79_admin_content_detail/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_79_admin_content_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_79_admin_content_detail/models.py), [`query.py`](../../../app/modules/admin/api_79_admin_content_detail/query.py), [`validate.py`](../../../app/modules/admin/api_79_admin_content_detail/validate.py), [`view.py`](../../../app/modules/admin/api_79_admin_content_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_map_content`, `_parse_lecture_id`, `_map_lesson_preview`, `get_admin_content`.
- Validation functions khai báo: `validate_admin_request`, `parse_admin_content_id`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
