---
title: "Overview"
order: 2
dd_id: "030"
api_name: "Autosave/lưu câu trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `030` |
| Tên API | `Autosave/lưu câu trả lời` |
| Method / endpoint | `PUT /api/v1/attempts/{attempt_id}/answers` |
| Route handler | `attempt_answer` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`PUT /api/v1/attempts/{attempt_id}/answers` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_30_attempts_answers`](../../../app/modules/student/api_30_attempts_answers/).
- Module files: [`__init__.py`](../../../app/modules/student/api_30_attempts_answers/__init__.py), [`models.py`](../../../app/modules/student/api_30_attempts_answers/models.py), [`query.py`](../../../app/modules/student/api_30_attempts_answers/query.py), [`validate.py`](../../../app/modules/student/api_30_attempts_answers/validate.py), [`view.py`](../../../app/modules/student/api_30_attempts_answers/view.py).
- View functions khai báo: `parse_choice_id`, `format_iso_timestamp`, `find_attempt`, `find_question`, `upsert_answer`, `find_attempt_answers`, `save_attempt_answer`, `_internal_error`.
- Validation functions khai báo: `validate_attempt_id`, `validate_question_id`, `validate_save_answer_request`, `validation_error`, `resource_not_found`, `access_denied`.
- Literal role guard tìm thấy trong module: `STUDENT`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
