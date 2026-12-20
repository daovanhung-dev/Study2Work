---
title: "Overview"
order: 2
dd_id: "097"
api_name: "Lấy reported discussions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `097` |
| Tên API | `Lấy reported discussions` |
| Method / endpoint | `GET /api/v1/admin/discussions/reported` |
| Route handler | `get_admin_reported_discussions_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminReportedDiscussionsEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/discussions/reported` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_97_admin_discussions_reported`](../../../app/modules/admin/api_97_admin_discussions_reported/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_97_admin_discussions_reported/__init__.py), [`models.py`](../../../app/modules/admin/api_97_admin_discussions_reported/models.py), [`query.py`](../../../app/modules/admin/api_97_admin_discussions_reported/query.py), [`validate.py`](../../../app/modules/admin/api_97_admin_discussions_reported/validate.py), [`view.py`](../../../app/modules/admin/api_97_admin_discussions_reported/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_query_parameters`, `_normalize_count_row`, `_discussion_title`, `_map_discussion_row`, `_map_page`, `get_admin_reported_discussions`.
- Validation functions khai báo: `_parse_int32`, `_invalid_page`, `validate_admin_reported_discussions_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
