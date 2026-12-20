---
title: "Request"
order: 3
dd_id: "087"
api_name: "Lấy danh sách quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_quizzes_endpoint` — `GET /api/v1/admin/quizzes`

```python
def get_admin_quizzes_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `AdminQuizzesQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `q` | `str &#124; None` | `None` |
| `course_id` | `int &#124; None` | `None` |
| `status` | `str &#124; None` | `None` |
| `page` | `int` | `1` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
