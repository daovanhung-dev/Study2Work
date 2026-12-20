---
title: "Overview"
order: 2
dd_id: "090"
api_name: "Xóa quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `090` |
| Tên API | `Xóa quiz` |
| Method / endpoint | `DELETE /api/v1/admin/quizzes/{quiz_id}` |
| Route handler | `delete_admin_quiz_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `DeleteAdminQuizEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`DELETE /api/v1/admin/quizzes/{quiz_id}` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_90_admin_quizzes_delete`](../../../app/modules/admin/api_90_admin_quizzes_delete/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/__init__.py), [`models.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/models.py), [`query.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/query.py), [`validate.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/validate.py), [`view.py`](../../../app/modules/admin/api_90_admin_quizzes_delete/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_rollback_safely`, `_valid_id`, `_locked_ids`, `_returned_ids_match`, `_map_delete_result`, `_map_tombstone_result`, `_commit_delete_result`, `delete_admin_quiz`.
- Validation functions khai báo: `parse_admin_quiz_delete_id`, `validate_admin_quiz_delete_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
