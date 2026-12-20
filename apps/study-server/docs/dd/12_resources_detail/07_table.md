---
title: "Định nghĩa table"
dd_id: "012"
api_name: "Lấy metadata / signed URL"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `RESOURCE_BY_ID` | `SELECT` | `resources` |
| `query.py` | `PUBLISHED_PARENT_COURSE` | `SELECT` | `lessons`, `courses` |
| `query.py` | `ACTIVE_COURSE_ENROLLMENT` | `SELECT` | `enrollments` |

## Source references

- [`api_12_resources_detail`](../../../app/modules/guest/api_12_resources_detail/)
- [`__init__.py`](../../../app/modules/guest/api_12_resources_detail/__init__.py), [`models.py`](../../../app/modules/guest/api_12_resources_detail/models.py), [`query.py`](../../../app/modules/guest/api_12_resources_detail/query.py), [`validate.py`](../../../app/modules/guest/api_12_resources_detail/validate.py), [`view.py`](../../../app/modules/guest/api_12_resources_detail/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
