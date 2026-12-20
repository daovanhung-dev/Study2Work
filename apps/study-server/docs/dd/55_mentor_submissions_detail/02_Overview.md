---
title: "Overview"
order: 2
dd_id: "055"
api_name: "Lấy bài làm và rubric Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `055` |
| Tên API | `Lấy bài làm và rubric Mentor` |
| Method / endpoint | `GET /api/v1/mentor/submissions/{submission_id}` |
| Route handler | `get_mentor_submission_detail` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorSubmissionEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/submissions/{submission_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_55_mentor_submissions_detail`](../../../app/modules/mentor/api_55_mentor_submissions_detail/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/models.py), [`query.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_55_mentor_submissions_detail/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_required_database_ids_are_valid`, `_map_submission`, `get_mentor_submission`.
- Validation functions khai báo: `parse_submission_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
