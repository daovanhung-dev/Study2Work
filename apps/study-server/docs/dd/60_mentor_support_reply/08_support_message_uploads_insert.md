---
title: "Định nghĩa table — SupportMessageUpload INSERT"
dd_id: "060"
api_name: "Gửi phản hồi"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table — SupportMessageUpload INSERT

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `INSERT_MENTOR_SUPPORT_MESSAGE` | `INSERT` | `support_requests`, `courses`, `support_messages` |
| `query.py` | `INSERT_MENTOR_SUPPORT_MESSAGE_UPLOADS` | `INSERT` | `UNNEST`, `support_message_uploads` |

## Source references

- [`api_60_mentor_support_reply`](../../../app/modules/mentor/api_60_mentor_support_reply/)
- [`__init__.py`](../../../app/modules/mentor/api_60_mentor_support_reply/__init__.py), [`models.py`](../../../app/modules/mentor/api_60_mentor_support_reply/models.py), [`query.py`](../../../app/modules/mentor/api_60_mentor_support_reply/query.py), [`validate.py`](../../../app/modules/mentor/api_60_mentor_support_reply/validate.py), [`view.py`](../../../app/modules/mentor/api_60_mentor_support_reply/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
