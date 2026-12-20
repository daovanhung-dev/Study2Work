---
title: "Request"
order: 3
dd_id: "103"
api_name: "Xuất báo cáo tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `admin_community_impact_export_endpoint` — `GET /api/v1/admin/reports/community-impact/export`

```python
def admin_community_impact_export_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CommunityImpactQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `period` | `AdminReportPeriod` | `required` |
| `segment` | `Literal['learning', 'community'] &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
