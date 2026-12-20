---
title: "Overview"
order: 2
dd_id: "049"
api_name: "Lấy cây nội dung course"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `049` |
| Tên API | `Lấy cây nội dung course` |
| Method / endpoint | `GET /api/v1/mentor/courses/{course_id}/content` |
| Route handler | `get_mentor_course_contents` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetCourseContentsEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/courses/{course_id}/content` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_49_mentor_content_list`](../../../app/modules/mentor/api_49_mentor_content_list/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_49_mentor_content_list/__init__.py), [`models.py`](../../../app/modules/mentor/api_49_mentor_content_list/models.py), [`query.py`](../../../app/modules/mentor/api_49_mentor_content_list/query.py), [`validate.py`](../../../app/modules/mentor/api_49_mentor_content_list/validate.py), [`view.py`](../../../app/modules/mentor/api_49_mentor_content_list/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_contents`, `get_course_contents`.
- Validation functions khai báo: `parse_course_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
