---
title: "Định nghĩa table"
dd_id: "079"
api_name: "Lấy chi tiết content và metadata review"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ADMIN_CONTENT` | `SELECT` | `contents` |
| `query.py` | `FIND_ADMIN_LESSON_PREVIEW` | `SELECT` | `lessons`, `lesson_uploads`, `uploads` |

## Source references

- [`api_79_admin_content_detail`](../../../app/modules/admin/api_79_admin_content_detail/)
- [`__init__.py`](../../../app/modules/admin/api_79_admin_content_detail/__init__.py), [`models.py`](../../../app/modules/admin/api_79_admin_content_detail/models.py), [`query.py`](../../../app/modules/admin/api_79_admin_content_detail/query.py), [`validate.py`](../../../app/modules/admin/api_79_admin_content_detail/validate.py), [`view.py`](../../../app/modules/admin/api_79_admin_content_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
