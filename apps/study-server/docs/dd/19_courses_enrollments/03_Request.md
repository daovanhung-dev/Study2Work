---
title: "Request"
order: 3
dd_id: "019"
api_name: "Tạo quyền học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `create_enrollment_endpoint` — `POST /api/v1/courses/{course_id}/enrollments`

```python
def create_enrollment_endpoint(payload: CreateEnrollmentRequest, request: Request, course_id: str = Path(include_in_schema=False), authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CreateEnrollmentRequest`

| Field | Type | Default/requiredness |
|---|---|---|
| `course_id` | `int` | `required` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
