---
title: "Định nghĩa table"
dd_id: "048"
api_name: "Tải lại lecture vừa tạo"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_LECTURE` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_LECTURE_UPLOAD_ASSETS` | `SELECT` | `lesson_uploads`, `uploads` |

## Source references

- [`api_48_mentor_lecture_detail`](../../../app/modules/mentor/api_48_mentor_lecture_detail/)
- [`__init__.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/__init__.py), [`models.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/models.py), [`query.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/query.py), [`validate.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/validate.py), [`view.py`](../../../app/modules/mentor/api_48_mentor_lecture_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
