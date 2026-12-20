---
title: "Overview"
order: 2
dd_id: "047"
api_name: "Tạo lecture"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `047` |
| Tên API | `Tạo lecture` |
| Method / endpoint | `POST /api/v1/mentor/courses/{course_id}/lectures` |
| Route handler | `create_mentor_lecture` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `CreateLectureEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/courses/{course_id}/lectures` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_47_mentor_lectures_create`](../../../app/modules/mentor/api_47_mentor_lectures_create/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_47_mentor_lectures_create/__init__.py), [`models.py`](../../../app/modules/mentor/api_47_mentor_lectures_create/models.py), [`query.py`](../../../app/modules/mentor/api_47_mentor_lectures_create/query.py), [`validate.py`](../../../app/modules/mentor/api_47_mentor_lectures_create/validate.py), [`view.py`](../../../app/modules/mentor/api_47_mentor_lectures_create/view.py).
- View functions khai báo: `_internal_error`, `_course_not_found`, `_assets_not_found`, `_access_denied`, `_rollback_safely`, `_resolve_assets`, `create_lecture`.
- Validation functions khai báo: `_validation_error`, `validate_lecture_course_id`, `validate_asset_refs`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
