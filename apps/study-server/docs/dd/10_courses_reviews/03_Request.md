---
title: "Request"
order: 3
dd_id: "010"
api_name: "Lấy đánh giá khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `course_reviews` — `GET /api/v1/courses/{course_id}/reviews`

```python
def course_reviews(course_id: str, request: Request, course_query: CourseReviewsQuery = course_reviews_query_dependency, db: Session = db_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

### `CourseReviewsQuery`

| Field | Type | Default/requiredness |
|---|---|---|
| `page` | `int &#124; None` | `None` |
| `rating` | `str &#124; None` | `None` |

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
