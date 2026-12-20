---
title: "Overview"
order: 2
dd_id: "078"
api_name: "Lấy pending content"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `078` |
| Tên API | `Lấy pending content` |
| Method / endpoint | `GET /api/v1/admin/content/pending` |
| Route handler | `get_admin_pending_contents_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminPendingContentsEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/content/pending` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_78_admin_content_pending`](../../../app/modules/admin/api_78_admin_content_pending/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_78_admin_content_pending/__init__.py), [`models.py`](../../../app/modules/admin/api_78_admin_content_pending/models.py), [`query.py`](../../../app/modules/admin/api_78_admin_content_pending/query.py), [`validate.py`](../../../app/modules/admin/api_78_admin_content_pending/validate.py), [`view.py`](../../../app/modules/admin/api_78_admin_content_pending/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_query_parameters`, `_normalize_count_row`, `_map_content_row`, `_map_page`, `get_admin_pending_contents`.
- Validation functions khai báo: `validate_admin_request`, `_parse_int64`, `_validation_error`, `validate_admin_pending_query`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
