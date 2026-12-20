---
title: "Overview"
order: 2
dd_id: "101"
api_name: "Lấy KPI tổng quan"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `101` |
| Tên API | `Lấy KPI tổng quan` |
| Method / endpoint | `GET /api/v1/admin/reports/summary` |
| Route handler | `admin_report_summary_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetAdminReportSummaryEnvelope` |
| Actor/module namespace | `ADMIN` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/admin/reports/summary` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_101_admin_reports_summary`](../../../app/modules/admin/api_101_admin_reports_summary/).
- Module files: [`__init__.py`](../../../app/modules/admin/api_101_admin_reports_summary/__init__.py), [`models.py`](../../../app/modules/admin/api_101_admin_reports_summary/models.py), [`query.py`](../../../app/modules/admin/api_101_admin_reports_summary/query.py), [`validate.py`](../../../app/modules/admin/api_101_admin_reports_summary/validate.py), [`view.py`](../../../app/modules/admin/api_101_admin_reports_summary/view.py).
- View functions khai báo: `_internal_error`, `_rollback_safely`, `_count_value`, `get_admin_report_summary`.
- Validation functions khai báo: `vietnam_today`, `_invalid_date`, `_invalid_period`, `_parse_date`, `normalize_admin_report_period`, `validate_admin_report_summary_request`.
- Literal role guard tìm thấy trong module: `ADMIN`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
