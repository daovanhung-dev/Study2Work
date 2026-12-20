---
title: "Overview"
order: 2
dd_id: "103"
api_name: "Xuất báo cáo tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `103` |
| Tên API | `Xuất báo cáo tác động cộng đồng` |
| Method / endpoint | `GET /api/v1/admin/reports/community-impact/export` |
| Route handler | `admin_community_impact_export_endpoint` |
| HTTP success status khai báo tại route | `202` |
| Response model khai báo tại route | `CommunityExportOperationEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/reports/community-impact/export` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_103_admin_reports_community_impact_export`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/__init__.py), [`models.py`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/models.py), [`query.py`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/query.py), [`validate.py`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/validate.py), [`view.py`](../../../app/modules/admin/api_103_admin_reports_community_impact_export/view.py).
- View functions khai báo: `request_community_impact_export`.
- Validation functions khai báo: `_invalid_filter`, `validate_community_export_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
