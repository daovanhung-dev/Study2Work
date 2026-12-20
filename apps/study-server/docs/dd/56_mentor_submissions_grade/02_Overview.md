---
title: "Overview"
order: 2
dd_id: "056"
api_name: "Lưu điểm bài làm Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `056` |
| Tên API | `Lưu điểm bài làm Mentor` |
| Method / endpoint | `POST /api/v1/mentor/submissions/{submission_id}/grade` |
| Route handler | `post_mentor_submission_grade` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GradeMentorSubmissionEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/submissions/{submission_id}/grade` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_56_mentor_submissions_grade`](../../../app/modules/mentor/api_56_mentor_submissions_grade/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/__init__.py), [`models.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/models.py), [`query.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/query.py), [`validate.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/validate.py), [`view.py`](../../../app/modules/mentor/api_56_mentor_submissions_grade/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_score_out_of_range`, `_rollback_safely`, `_required_database_ids_are_valid`, `_updated_row_matches_candidate`, `_map_submission`, `grade_mentor_submission`.
- Validation functions khai báo: `parse_submission_id`, `parse_assignment_max_score`, `score_is_within_assignment_max`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
