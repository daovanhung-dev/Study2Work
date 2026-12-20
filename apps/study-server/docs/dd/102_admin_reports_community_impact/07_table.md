---
title: "Định nghĩa table"
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `COUNT_COMMUNITY_IMPACT_LEARNERS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_COMPLETIONS` | `SELECT` | `enrollments` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_TOPICS` | `SELECT` | `discussions` |
| `query.py` | `COUNT_COMMUNITY_IMPACT_REPLIES` | `SELECT` | `discussions` |
| `query.py` | `GET_COMMUNITY_IMPACT_DAILY_SERIES` | `SELECT` | `generate_series`, `enrollments`, `discussions`, `calendar`, `enrollments_by_day`, `completions_by_day`, `topics_by_day`, `replies_by_day` |

## Source references

- [`api_102_admin_reports_community_impact`](../../../app/modules/admin/api_102_admin_reports_community_impact/)
- [`__init__.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/__init__.py), [`models.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/models.py), [`query.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/query.py), [`validate.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/validate.py), [`view.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
