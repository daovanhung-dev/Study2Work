---
title: "Định nghĩa table"
dd_id: "059"
api_name: "Lấy nội dung request/thread"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_SUPPORT_REQUEST` | `SELECT` | `support_requests`, `courses`, `users` |
| `query.py` | `LIST_MENTOR_SUPPORT_REQUEST_MESSAGES` | `SELECT` | `support_requests`, `courses`, `support_messages`, `users`, `support_message_uploads`, `uploads` |

## Source references

- [`api_59_mentor_support_request_detail`](../../../app/modules/mentor/api_59_mentor_support_request_detail/)
- [`__init__.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/models.py), [`query.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_59_mentor_support_request_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
