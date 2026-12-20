---
title: "Định nghĩa table"
dd_id: "099"
api_name: "Điều chỉnh trạng thái kiểm duyệt discussion"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_DISCUSSION_FOR_MODERATION` | `SELECT` | `discussions`, `users`, `OF` |
| `query.py` | `UPDATE_ADMIN_DISCUSSION_MODERATION` | `UPDATE` | `discussions` |
| `query.py` | `INSERT_ADMIN_DISCUSSION_MODERATION_EVENT` | `INSERT` | `discussion_moderation_events` |

## Source references

- [`api_99_admin_discussions_moderate`](../../../app/modules/admin/api_99_admin_discussions_moderate/)
- [`__init__.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/__init__.py), [`models.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/models.py), [`query.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/query.py), [`validate.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/validate.py), [`view.py`](../../../app/modules/admin/api_99_admin_discussions_moderate/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
