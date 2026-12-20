---
title: "Định nghĩa table"
dd_id: "049"
api_name: "Lấy cây nội dung course"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_MENTOR_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_COURSE_CONTENTS` | `SELECT` | `contents` |

## Source references

- [`api_49_mentor_content_list`](../../../app/modules/mentor/api_49_mentor_content_list/)
- [`__init__.py`](../../../app/modules/mentor/api_49_mentor_content_list/__init__.py), [`models.py`](../../../app/modules/mentor/api_49_mentor_content_list/models.py), [`query.py`](../../../app/modules/mentor/api_49_mentor_content_list/query.py), [`validate.py`](../../../app/modules/mentor/api_49_mentor_content_list/validate.py), [`view.py`](../../../app/modules/mentor/api_49_mentor_content_list/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
