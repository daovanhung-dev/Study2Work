---
title: "Request"
order: 3
dd_id: "099"
api_name: "Điều chỉnh trạng thái kiểm duyệt discussion"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `moderate_admin_discussion_endpoint` — `PATCH /api/v1/admin/discussions/{discussion_id}/moderate`

```python
def moderate_admin_discussion_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `ModerateDiscussionRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `action` | `Literal['HIDE', 'LOCK', 'WARN']` | `required` |
| `reason` | `StrictStr` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
