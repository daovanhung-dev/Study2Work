---
title: "Định nghĩa table"
dd_id: "052"
api_name: "Publish/unpublish nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_CONTENT` | `SELECT` | `contents`, `courses`, `OF` |
| `query.py` | `UPDATE_PUBLICATION_STATUS` | `UPDATE` | `contents` |

## Source references

- [`api_52_mentor_content_publish`](../../../app/modules/mentor/api_52_mentor_content_publish/)
- [`__init__.py`](../../../app/modules/mentor/api_52_mentor_content_publish/__init__.py), [`models.py`](../../../app/modules/mentor/api_52_mentor_content_publish/models.py), [`query.py`](../../../app/modules/mentor/api_52_mentor_content_publish/query.py), [`validate.py`](../../../app/modules/mentor/api_52_mentor_content_publish/validate.py), [`view.py`](../../../app/modules/mentor/api_52_mentor_content_publish/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
