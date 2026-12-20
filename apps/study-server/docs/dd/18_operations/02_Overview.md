---
title: "Overview"
order: 2
dd_id: "018"
api_name: "Theo dõi tác vụ bất đồng bộ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `018` |
| Tên API | `Theo dõi tác vụ bất đồng bộ` |
| Method / endpoint | `GET /api/v1/operations/{operation_id}` |
| Route handler | `operation_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `SHARED` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/operations/{operation_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_18_operations`](../../../app/modules/shared/api_18_operations/).
- Module files: [`__init__.py`](../../../app/modules/shared/api_18_operations/__init__.py), [`models.py`](../../../app/modules/shared/api_18_operations/models.py), [`query.py`](../../../app/modules/shared/api_18_operations/query.py), [`validate.py`](../../../app/modules/shared/api_18_operations/validate.py), [`view.py`](../../../app/modules/shared/api_18_operations/view.py).
- View functions khai báo: `_internal_error`, `_map_export_result`, `get_operation`.
- Validation functions khai báo: `validate_operation_request`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
