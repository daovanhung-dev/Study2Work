---
title: "Overview"
order: 2
dd_id: "066"
api_name: "Lấy analytics tổng hợp"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Overview

## Khái quát theo source

| Thuộc tính | Giá trị |
|---|---|
| API ID | `066` |
| Tên API | `Lấy analytics tổng hợp` |
| Method / endpoint | `GET /api/v1/mentor/courses/{course_id}/analytics` |
| Route handler | `get_mentor_course_analytics_endpoint` |
| HTTP success status khai báo tại route | `200` |
| Response model khai báo tại route | `GetMentorCourseAnalyticsEnvelope` |
| Actor/module namespace | `MENTOR` |
| Source status | `VERIFIED` |
| Mã route bổ sung cùng API marker | `Không có` |

## Current implementation

`GET /api/v1/mentor/courses/{course_id}/analytics` is registered in current source.

- Router: [`app/api/v1.py`](../../../app/api/v1.py).
- Module: [`api_66_mentor_course_analytics`](../../../app/modules/mentor/api_66_mentor_course_analytics/).
- Module files: [`__init__.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/__init__.py), [`models.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/models.py), [`query.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/query.py), [`validate.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/validate.py), [`view.py`](../../../app/modules/mentor/api_66_mentor_course_analytics/view.py).
- View functions khai báo: `_internal_error`, `_not_found`, `_access_denied`, `_rollback_safely`, `_map_analytics_row`, `get_mentor_course_analytics`.
- Validation functions khai báo: `parse_course_id`.
- Literal role guard tìm thấy trong module: `STUDENT`, `MENTOR`

## Giới hạn bằng chứng

`VERIFIED` chỉ xác nhận route/module hiện diện trong source checkout. `NOT_FOUND` nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.
