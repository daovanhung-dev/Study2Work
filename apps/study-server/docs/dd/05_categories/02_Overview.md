---
title: "Overview"
order: 2
dd_id: "005"
api_name: "Nạp danh mục cho bộ lọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `005` |
| Tên API | `Nạp danh mục cho bộ lọc` |
| Method / endpoint | `GET /api/v1/categories` |
| Route handler | `categories` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `GUEST` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/categories` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_05_categories`](../../../app/modules/guest/api_05_categories/).
- Module files: [`__init__.py`](../../../app/modules/guest/api_05_categories/__init__.py), [`models.py`](../../../app/modules/guest/api_05_categories/models.py), [`query.py`](../../../app/modules/guest/api_05_categories/query.py), [`validate.py`](../../../app/modules/guest/api_05_categories/validate.py), [`view.py`](../../../app/modules/guest/api_05_categories/view.py).
- View functions khai báo: `find_active_categories`, `get_categories`, `_internal_error`.
- Validation functions khai báo: `resolve_category_locale`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
