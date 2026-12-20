---
title: "Định nghĩa table"
dd_id: "081"
api_name: "Từ chối nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_CONTENT_FOR_REJECTION` | `SELECT` | `contents` |
| `query.py` | `REJECT_ADMIN_CONTENT` | `UPDATE` | `contents` |
| `query.py` | `REJECT_ADMIN_LESSON` | `UPDATE` | `lessons` |
| `query.py` | `INSERT_ADMIN_CONTENT_REVIEW_DECISION` | `INSERT` | `content_review_audit_logs` |

## Source references

- [`api_81_admin_content_reject`](../../../app/modules/admin/api_81_admin_content_reject/)
- [`__init__.py`](../../../app/modules/admin/api_81_admin_content_reject/__init__.py), [`models.py`](../../../app/modules/admin/api_81_admin_content_reject/models.py), [`query.py`](../../../app/modules/admin/api_81_admin_content_reject/query.py), [`validate.py`](../../../app/modules/admin/api_81_admin_content_reject/validate.py), [`view.py`](../../../app/modules/admin/api_81_admin_content_reject/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
