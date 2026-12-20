---
title: "Overview"
order: 2
dd_id: "012"
api_name: "Lấy metadata / signed URL"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `012` |
| Tên API | `Lấy metadata / signed URL` |
| Method / endpoint | `GET /api/v1/resources/{resource_id}` |
| Route handler | `resource_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/resources/{resource_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_12_resources_detail`](../../../app/modules/guest/api_12_resources_detail/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_12_resources_detail/__init__.py), [`models.py`](../../../app/modules/guest/api_12_resources_detail/models.py), [`query.py`](../../../app/modules/guest/api_12_resources_detail/query.py), [`validate.py`](../../../app/modules/guest/api_12_resources_detail/validate.py), [`view.py`](../../../app/modules/guest/api_12_resources_detail/view.py).
- View functions khai báo: `find_resource`, `find_published_parent_course`, `get_resource_detail`, `_internal_error`, `_access_denied`, `_dependency_unavailable`.
- Validation functions khai báo: `validate_resource_id`, `resource_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
