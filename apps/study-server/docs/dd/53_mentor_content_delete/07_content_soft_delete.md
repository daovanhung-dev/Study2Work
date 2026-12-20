---
title: "Định nghĩa mapping xóa Content"
dd_id: "053"
api_name: "Xóa nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa mapping xóa Content

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_CONTENT` | `SELECT` | `contents`, `courses`, `OF` |
| `query.py` | `HAS_ACTIVE_CHILD_CONTENT` | `SELECT` | `contents` |
| `query.py` | `SOFT_DELETE_CONTENT` | `UPDATE` | `contents` |

## Source references

- [`api_53_mentor_content_delete`](../../../app/modules/mentor/api_53_mentor_content_delete/)
- [`__init__.py`](../../../app/modules/mentor/api_53_mentor_content_delete/__init__.py), [`models.py`](../../../app/modules/mentor/api_53_mentor_content_delete/models.py), [`query.py`](../../../app/modules/mentor/api_53_mentor_content_delete/query.py), [`validate.py`](../../../app/modules/mentor/api_53_mentor_content_delete/validate.py), [`view.py`](../../../app/modules/mentor/api_53_mentor_content_delete/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
