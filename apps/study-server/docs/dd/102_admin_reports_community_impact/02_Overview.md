---
title: "Overview"
order: 2
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `102` |
| Tên API | `Lấy dữ liệu tác động cộng đồng` |
| Method / endpoint | `GET /api/v1/admin/reports/community-impact` |
| Route handler | `admin_community_impact_report_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetCommunityImpactEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/reports/community-impact` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_102_admin_reports_community_impact`](../../../app/modules/admin/api_102_admin_reports_community_impact/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/__init__.py), [`models.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/models.py), [`query.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/query.py), [`validate.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/validate.py), [`view.py`](../../../app/modules/admin/api_102_admin_reports_community_impact/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_count_value`, `build_community_impact_report`, `get_community_impact_report`.
- Validation functions khai báo: `normalize_community_impact_filters`, `validate_community_impact_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
