---
title: "Định nghĩa table"
dd_id: "051"
api_name: "Cập nhật nội dung Mentor"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_CONTENT` | `SELECT` | `contents`, `courses`, `OF` |
| `query.py` | `ARCHIVE_CONTENT_VERSION` | `INSERT` | `content_versions` |
| `query.py` | `UPDATE_CONTENT` | `UPDATE` | `contents` |

## Source references

- [`api_51_mentor_content_update`](../../../app/modules/mentor/api_51_mentor_content_update/)
- [`__init__.py`](../../../app/modules/mentor/api_51_mentor_content_update/__init__.py), [`models.py`](../../../app/modules/mentor/api_51_mentor_content_update/models.py), [`query.py`](../../../app/modules/mentor/api_51_mentor_content_update/query.py), [`validate.py`](../../../app/modules/mentor/api_51_mentor_content_update/validate.py), [`view.py`](../../../app/modules/mentor/api_51_mentor_content_update/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
