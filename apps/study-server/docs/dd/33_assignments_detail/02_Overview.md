---
title: "Overview"
order: 2
dd_id: "033"
api_name: "Lấy đề bài/rule/deadline"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `033` |
| Tên API | `Lấy đề bài/rule/deadline` |
| Method / endpoint | `GET /api/v1/assignments/{assignment_id}` |
| Route handler | `assignment_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/assignments/{assignment_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_33_assignments_detail`](../../../app/modules/student/api_33_assignments_detail/).
- Module files: [`__init__.py`](../../../app/modules/student/api_33_assignments_detail/__init__.py), [`models.py`](../../../app/modules/student/api_33_assignments_detail/models.py), [`query.py`](../../../app/modules/student/api_33_assignments_detail/query.py), [`validate.py`](../../../app/modules/student/api_33_assignments_detail/validate.py), [`view.py`](../../../app/modules/student/api_33_assignments_detail/view.py).
- View functions khai báo: `find_assignment`, `_internal_error`, `get_assignment_detail`.
- Validation functions khai báo: `validate_assignment_id`, `assignment_not_found`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
