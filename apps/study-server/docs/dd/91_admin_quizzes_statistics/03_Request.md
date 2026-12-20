---
title: "Request"
order: 3
dd_id: "091"
api_name: "Xem thống kê quiz"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `get_admin_quiz_statistics_endpoint` — `GET /api/v1/admin/quizzes/{quiz_id}/statistics`

```python
def get_admin_quiz_statistics_endpoint(request: Request, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
