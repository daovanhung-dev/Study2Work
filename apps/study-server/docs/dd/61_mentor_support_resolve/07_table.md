---
title: "Định nghĩa table"
dd_id: "061"
api_name: "Đóng yêu cầu hỗ trợ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_SUPPORT_REQUEST_FOR_RESOLVE` | `SELECT` | `support_requests`, `courses`, `users`, `OF` |
| `query.py` | `UPDATE_MENTOR_SUPPORT_REQUEST_RESOLVED` | `UPDATE` | `courses`, `support_requests` |

## Source references

- [`api_61_mentor_support_resolve`](../../../app/modules/mentor/api_61_mentor_support_resolve/)
- [`__init__.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/__init__.py), [`models.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/models.py), [`query.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/query.py), [`validate.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/validate.py), [`view.py`](../../../app/modules/mentor/api_61_mentor_support_resolve/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
