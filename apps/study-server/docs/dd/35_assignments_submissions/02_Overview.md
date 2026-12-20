---
title: "Overview"
order: 2
dd_id: "035"
api_name: "Tạo/nộp submission"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `035` |
| Tên API | `Tạo/nộp submission` |
| Method / endpoint | `POST /api/v1/assignments/{assignment_id}/submissions` |
| Route handler | `assignment_submission` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/assignments/{assignment_id}/submissions` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_35_assignments_submissions`](../../../app/modules/student/api_35_assignments_submissions/).
- Module files: [`__init__.py`](../../../app/modules/student/api_35_assignments_submissions/__init__.py), [`models.py`](../../../app/modules/student/api_35_assignments_submissions/models.py), [`query.py`](../../../app/modules/student/api_35_assignments_submissions/query.py), [`validate.py`](../../../app/modules/student/api_35_assignments_submissions/validate.py), [`view.py`](../../../app/modules/student/api_35_assignments_submissions/view.py).
- View functions khai báo: `create_submission`, `_internal_error`.
- Validation functions khai báo: `validate_submission_request`, `_parse_upload_id`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
