---
title: "Định nghĩa table"
dd_id: "027"
api_name: "Tìm bài tiếp theo theo curriculum"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_CURRENT_LESSON` | `SELECT` | `lessons`, `courses` |
| `query.py` | `FIND_NEXT_LESSON` | `SELECT` | `lessons` |

## Source references

- [`api_27_lessons_next`](../../../app/modules/student/api_27_lessons_next/)
- [`__init__.py`](../../../app/modules/student/api_27_lessons_next/__init__.py), [`models.py`](../../../app/modules/student/api_27_lessons_next/models.py), [`query.py`](../../../app/modules/student/api_27_lessons_next/query.py), [`validate.py`](../../../app/modules/student/api_27_lessons_next/validate.py), [`view.py`](../../../app/modules/student/api_27_lessons_next/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
