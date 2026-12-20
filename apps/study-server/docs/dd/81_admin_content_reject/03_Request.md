---
title: "Request"
order: 3
dd_id: "081"
api_name: "Từ chối nội dung"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `reject_admin_content_endpoint` — `PATCH /api/v1/admin/content/{content_id}/reject`

```python
def reject_admin_content_endpoint(request: Request, content_request: RejectAdminContentRequest, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `RejectAdminContentRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `reason` | `str` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
