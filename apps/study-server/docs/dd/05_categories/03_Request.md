---
title: "Request"
order: 3
dd_id: "005"
api_name: "Nạp danh mục cho bộ lọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `categories` — `GET /api/v1/categories`

```python
def categories(request: Request, category_query: CategoryQuery = category_query_dependency, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CategoryQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `locale` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
