---
title: "Định nghĩa table"
dd_id: "010"
api_name: "Lấy đánh giá khóa học"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Định nghĩa table

## Source-backed mapping

| Source | SQL symbol/function | Operation | Tables identified |
|---|---|---|---|
| `query.py` | `GET_PUBLISHED_COURSE` | `SELECT` | `courses` |
| `query.py` | `LIST_COURSE_REVIEWS` | `SELECT` | `discussions`, `users` |
| `query.py` | `LIST_REVIEW_REPLIES` | `SELECT` | `discussions`, `users` |
| `query.py` | `COUNT_COURSE_REVIEWS` | `SELECT` | `discussions` |

## Source references

- [`api_10_courses_reviews`](../../../app/modules/guest/api_10_courses_reviews/)
- [`__init__.py`](../../../app/modules/guest/api_10_courses_reviews/__init__.py), [`models.py`](../../../app/modules/guest/api_10_courses_reviews/models.py), [`query.py`](../../../app/modules/guest/api_10_courses_reviews/query.py), [`validate.py`](../../../app/modules/guest/api_10_courses_reviews/validate.py), [`view.py`](../../../app/modules/guest/api_10_courses_reviews/view.py)
- [`app/api/v1.py`](../../../app/api/v1.py)

This sheet records only statements identified in the current source module. Database live state is not inferred.
