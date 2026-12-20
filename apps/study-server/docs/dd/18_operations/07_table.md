---
title: "Định nghĩa table"
dd_id: "018"
api_name: "Theo dõi tác vụ bất đồng bộ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `FIND_NOTIFICATION_OPERATION` | `SELECT` | `notifications`, `notification_deliveries` |
| `query.py` | `FIND_STUDY_EXPORT_OPERATION` | `SELECT` | `study_operations`, `study_export_assets` |

## Source references

- [`api_18_operations`](../../../app/modules/shared/api_18_operations/)
- [`__init__.py`](../../../app/modules/shared/api_18_operations/__init__.py), [`models.py`](../../../app/modules/shared/api_18_operations/models.py), [`query.py`](../../../app/modules/shared/api_18_operations/query.py), [`validate.py`](../../../app/modules/shared/api_18_operations/validate.py), [`view.py`](../../../app/modules/shared/api_18_operations/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
