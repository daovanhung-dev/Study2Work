---
title: "Định nghĩa table"
dd_id: "080"
api_name: "Phê duyệt nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_ADMIN_CONTENT_FOR_APPROVAL` | `SELECT` | `contents` |
| `query.py` | `APPROVE_ADMIN_CONTENT` | `UPDATE` | `contents` |
| `query.py` | `PUBLISH_ADMIN_LESSON` | `UPDATE` | `lessons` |
| `query.py` | `INSERT_ADMIN_CONTENT_REVIEW_AUDIT` | `INSERT` | `content_review_audit_logs` |

## Source references

- [`api_80_admin_content_approve`](../../../app/modules/admin/api_80_admin_content_approve/)
- [`__init__.py`](../../../app/modules/admin/api_80_admin_content_approve/__init__.py), [`models.py`](../../../app/modules/admin/api_80_admin_content_approve/models.py), [`query.py`](../../../app/modules/admin/api_80_admin_content_approve/query.py), [`validate.py`](../../../app/modules/admin/api_80_admin_content_approve/validate.py), [`view.py`](../../../app/modules/admin/api_80_admin_content_approve/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
