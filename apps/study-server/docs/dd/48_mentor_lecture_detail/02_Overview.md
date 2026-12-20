---
title: "Overview"
order: 2
dd_id: "048"
api_name: "Tải lại lecture vừa tạo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `048` |
| Tên API | `Tải lại lecture vừa tạo` |
| Method / endpoint | `GET /api/v1/mentor/lectures/{lecture_id}` |
| Route handler | `get_mentor_lecture` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetLectureEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/lectures/{lecture_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_48_mentor_lecture_detail`](../../../app/modules/mentor/api_48_mentor_lecture_detail/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/models.py), [`query.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_assets`, `get_lecture`.
- Validation functions khai báo: `parse_lecture_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
