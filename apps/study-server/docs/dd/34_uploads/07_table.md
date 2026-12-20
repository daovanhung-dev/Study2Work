---
title: "Định nghĩa table"
dd_id: "034"
api_name: "Upload file"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ACTIVE_STUDENT_ENROLLMENT` | `SELECT` | `enrollments` |
| `query.py` | `FIND_MENTOR_OWNED_COURSE` | `SELECT` | `courses` |
| `query.py` | `INSERT_UPLOAD_ASSET` | `INSERT` | `uploads` |

## Source references

- [`api_34_uploads`](../../../app/modules/shared/api_34_uploads/)
- [`__init__.py`](../../../app/modules/shared/api_34_uploads/__init__.py), [`models.py`](../../../app/modules/shared/api_34_uploads/models.py), [`query.py`](../../../app/modules/shared/api_34_uploads/query.py), [`validate.py`](../../../app/modules/shared/api_34_uploads/validate.py), [`view.py`](../../../app/modules/shared/api_34_uploads/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
