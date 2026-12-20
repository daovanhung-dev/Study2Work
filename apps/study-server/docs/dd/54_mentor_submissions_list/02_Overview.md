---
title: "Overview"
order: 2
dd_id: "054"
api_name: "Lấy submissions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `054` |
| Tên API | `Lấy submissions` |
| Method / endpoint | `GET /api/v1/mentor/submissions` |
| Route handler | `get_mentor_submissions_list` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorSubmissionsEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/submissions` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_54_mentor_submissions_list`](../../../app/modules/mentor/api_54_mentor_submissions_list/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/__init__.py), [`models.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/models.py), [`query.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/query.py), [`view.py`](../../../app/modules/mentor/api_54_mentor_submissions_list/view.py).
- View functions khai báo: `_internal_error`, `_access_denied`, `_rollback_safely`, `_map_submissions`, `get_mentor_submissions`.
- Validation functions khai báo: không có `validate.py`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
