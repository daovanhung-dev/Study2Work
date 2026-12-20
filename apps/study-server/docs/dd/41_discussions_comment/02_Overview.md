---
title: "Overview"
order: 2
dd_id: "041"
api_name: "Thêm bình luận/trả lời"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `041` |
| Tên API | `Thêm bình luận/trả lời` |
| Method / endpoint | `POST /api/v1/discussions/{discussion_id}/comments` |
| Route handler | `create_student_discussion_comment` |
| HTTP success status khai báo tại route | `201` |
| Response model khai báo tại route | `dict[str, Any]` |
| Actor/module namespace | `STUDENT` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/discussions/{discussion_id}/comments` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_41_discussions_comment`](../../../app/modules/student/api_41_discussions_comment/).
- Module files: [`__init__.py`](../../../app/modules/student/api_41_discussions_comment/__init__.py), [`models.py`](../../../app/modules/student/api_41_discussions_comment/models.py), [`query.py`](../../../app/modules/student/api_41_discussions_comment/query.py), [`validate.py`](../../../app/modules/student/api_41_discussions_comment/validate.py), [`view.py`](../../../app/modules/student/api_41_discussions_comment/view.py).
- View functions khai báo: `add_discussion_comment`, `_internal_error`.
- Validation functions khai báo: `validate_comment_request`.
- Literal role guard tìm thấy trong module: No literal `role=` value was found in the module files.

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
