---
title: "Overview"
order: 2
dd_id: "060"
api_name: "Gửi phản hồi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `060` |
| Tên API | `Gửi phản hồi` |
| Method / endpoint | `POST /api/v1/mentor/support/{request_id}/reply` |
| Route handler | `post_mentor_support_reply` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `ReplyMentorSupportRequestEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`POST /api/v1/mentor/support/{request_id}/reply` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_60_mentor_support_reply`](../../../app/modules/mentor/api_60_mentor_support_reply/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_60_mentor_support_reply/__init__.py), [`models.py`](../../../app/modules/mentor/api_60_mentor_support_reply/models.py), [`query.py`](../../../app/modules/mentor/api_60_mentor_support_reply/query.py), [`validate.py`](../../../app/modules/mentor/api_60_mentor_support_reply/validate.py), [`view.py`](../../../app/modules/mentor/api_60_mentor_support_reply/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_resolve_uploads`, `_insert_result_is_valid`, `_links_match_request`, `reply_to_mentor_support_request`.
- Validation functions khai báo: `_validation_error`, `parse_support_request_id`, `parse_attachment_refs`, `validate_message`.
- Literal role guard tìm thấy trong module: `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
