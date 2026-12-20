---
title: "Overview"
order: 2
dd_id: "098"
api_name: "Lấy đầy đủ thread + report detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `098` |
| Tên API | `Lấy đầy đủ thread + report detail` |
| Method / endpoint | `GET /api/v1/admin/discussions/{discussion_id}` |
| Route handler | `get_admin_discussion_detail_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminDiscussionDetailEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/discussions/{discussion_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_98_admin_discussions_detail`](../../../app/modules/admin/api_98_admin_discussions_detail/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_98_admin_discussions_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_98_admin_discussions_detail/models.py), [`query.py`](../../../app/modules/admin/api_98_admin_discussions_detail/query.py), [`validate.py`](../../../app/modules/admin/api_98_admin_discussions_detail/validate.py), [`view.py`](../../../app/modules/admin/api_98_admin_discussions_detail/view.py).
- View functions khai báo: `_not_found`, `_internal_error`, `_rollback_safely`, `_discussion_title`, `_map_author`, `_map_comment`, `_map_discussion`, `_map_page`, `get_admin_discussion_detail`.
- Validation functions khai báo: `parse_admin_discussion_detail_id`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
