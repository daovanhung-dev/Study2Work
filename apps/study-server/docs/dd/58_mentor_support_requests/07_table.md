---
title: "Định nghĩa table"
dd_id: "058"
api_name: "Lấy support requests"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_MENTOR_SUPPORT_REQUESTS` | `SELECT` | `support_requests`, `courses`, `users` |
| `query.py` | `LIST_MENTOR_SUPPORT_MESSAGES` | `SELECT` | `support_requests`, `courses`, `support_messages`, `users`, `support_message_uploads`, `uploads` |

## Source references

- [`api_58_mentor_support_requests`](../../../app/modules/mentor/api_58_mentor_support_requests/)
- [`__init__.py`](../../../app/modules/mentor/api_58_mentor_support_requests/__init__.py), [`models.py`](../../../app/modules/mentor/api_58_mentor_support_requests/models.py), [`query.py`](../../../app/modules/mentor/api_58_mentor_support_requests/query.py), [`view.py`](../../../app/modules/mentor/api_58_mentor_support_requests/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
