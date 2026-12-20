---
title: "Overview"
order: 2
dd_id: "057"
api_name: "Lưu feedback bài nộp Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `057` |
| Tên API | `Lưu feedback bài nộp Mentor` |
| Method / endpoint | `POST /api/v1/mentor/submissions/{submission_id}/feedback` |
| Route handler | `post_mentor_submission_feedback` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `FeedbackMentorSubmissionEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/submissions/{submission_id}/feedback` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_57_mentor_submissions_feedback`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/__init__.py), [`models.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/models.py), [`query.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/query.py), [`validate.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/validate.py), [`view.py`](../../../app/modules/mentor/api_57_mentor_submissions_feedback/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_invalid_path`, `_rollback_safely`, `_required_database_ids_are_valid`, `_updated_row_matches_candidate`, `_map_submission`, `save_mentor_submission_feedback`.
- Validation functions khai báo: `parse_submission_id`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
