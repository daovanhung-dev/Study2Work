---
title: "Request"
order: 3
dd_id: "097"
api_name: "Lấy reported discussions"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_reported_discussions_endpoint` — `GET /api/v1/admin/discussions/reported`

```python
def get_admin_reported_discussions_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminReportedDiscussionsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `reason` | `str &#124; None` | `None` |
| `severity` | `str &#124; None` | `None` |
| `q` | `str &#124; None` | `None` |
| `status` | `ReportQueueStatus &#124; None` | `None` |
| `page` | `int` | `1` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
