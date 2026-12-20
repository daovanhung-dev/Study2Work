---
title: "Định nghĩa table"
dd_id: "078"
api_name: "Lấy pending content"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ADMIN_PENDING_CONTENTS` | `SELECT` | `contents` |
| `query.py` | `LIST_ADMIN_PENDING_CONTENTS` | `SELECT` | `contents` |

## Source references

- [`api_78_admin_content_pending`](../../../app/modules/admin/api_78_admin_content_pending/)
- [`__init__.py`](../../../app/modules/admin/api_78_admin_content_pending/__init__.py), [`models.py`](../../../app/modules/admin/api_78_admin_content_pending/models.py), [`query.py`](../../../app/modules/admin/api_78_admin_content_pending/query.py), [`validate.py`](../../../app/modules/admin/api_78_admin_content_pending/validate.py), [`view.py`](../../../app/modules/admin/api_78_admin_content_pending/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
