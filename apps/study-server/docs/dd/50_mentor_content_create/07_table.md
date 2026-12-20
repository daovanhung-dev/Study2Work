---
title: "Định nghĩa table"
dd_id: "050"
api_name: "Tạo nội dung mới Conditional"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `LOCK_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `NEXT_ROOT_CONTENT_ORDER` | `SELECT` | `contents` |
| `query.py` | `INSERT_CONTENT` | `INSERT` | `contents` |

## Source references

- [`api_50_mentor_content_create`](../../../app/modules/mentor/api_50_mentor_content_create/)
- [`__init__.py`](../../../app/modules/mentor/api_50_mentor_content_create/__init__.py), [`models.py`](../../../app/modules/mentor/api_50_mentor_content_create/models.py), [`query.py`](../../../app/modules/mentor/api_50_mentor_content_create/query.py), [`view.py`](../../../app/modules/mentor/api_50_mentor_content_create/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
