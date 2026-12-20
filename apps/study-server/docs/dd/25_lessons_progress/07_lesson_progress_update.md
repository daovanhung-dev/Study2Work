---
title: "Định nghĩa table"
dd_id: "025"
api_name: "Lưu vị trí và trạng thái"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `UPDATE_LESSON_PROGRESS_STATE` | `UPDATE` | `lesson_progress` |

## Source references

- [`api_25_lessons_progress`](../../../app/modules/student/api_25_lessons_progress/)
- [`__init__.py`](../../../app/modules/student/api_25_lessons_progress/__init__.py), [`models.py`](../../../app/modules/student/api_25_lessons_progress/models.py), [`query.py`](../../../app/modules/student/api_25_lessons_progress/query.py), [`validate.py`](../../../app/modules/student/api_25_lessons_progress/validate.py), [`view.py`](../../../app/modules/student/api_25_lessons_progress/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
