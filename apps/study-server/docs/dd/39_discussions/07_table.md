---
title: "Định nghĩa table"
dd_id: "039"
api_name: "Lấy danh sách thread"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_ROOT_DISCUSSIONS` | `SELECT` | `discussions`, `enrollments`, `courses` |
| `query.py` | `LIST_ROOT_DISCUSSIONS` | `SELECT` | `discussions`, `enrollments`, `courses`, `users` |
| `query.py` | `LIST_ACTIVE_COMMENTS` | `SELECT` | `discussions`, `users` |

## Source references

- [`api_39_discussions`](../../../app/modules/student/api_39_discussions/)
- [`__init__.py`](../../../app/modules/student/api_39_discussions/__init__.py), [`models.py`](../../../app/modules/student/api_39_discussions/models.py), [`query.py`](../../../app/modules/student/api_39_discussions/query.py), [`validate.py`](../../../app/modules/student/api_39_discussions/validate.py), [`view.py`](../../../app/modules/student/api_39_discussions/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
