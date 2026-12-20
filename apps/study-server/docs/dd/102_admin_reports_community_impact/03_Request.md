---
title: "Request"
order: 3
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `admin_community_impact_report_endpoint` — `GET /api/v1/admin/reports/community-impact`

```python
def admin_community_impact_report_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CommunityImpactQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `period` | `AdminReportPeriod` | `required` |
| `segment` | `Literal['learning', 'community'] &#124; None` | `None` |

### `AdminReportPeriod`

| Field | Type | Default/requiredness |
|---|---|---|
| `from_date` | `date` | `Field(alias='from')` |
| `to_date` | `date` | `Field(alias='to')` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
