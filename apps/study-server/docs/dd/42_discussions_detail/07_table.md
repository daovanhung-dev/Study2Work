---
title: "Định nghĩa table"
dd_id: "042"
api_name: "Tải lại thread thảo luận"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_ACCESSIBLE_DISCUSSION` | `SELECT` | `discussions`, `enrollments`, `courses`, `users` |
| `query.py` | `LIST_ACTIVE_COMMENTS` | `SELECT` | `discussions`, `users` |

## Source references

- [`api_42_discussions_detail`](../../../app/modules/student/api_42_discussions_detail/)
- [`__init__.py`](../../../app/modules/student/api_42_discussions_detail/__init__.py), [`models.py`](../../../app/modules/student/api_42_discussions_detail/models.py), [`query.py`](../../../app/modules/student/api_42_discussions_detail/query.py), [`validate.py`](../../../app/modules/student/api_42_discussions_detail/validate.py), [`view.py`](../../../app/modules/student/api_42_discussions_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
