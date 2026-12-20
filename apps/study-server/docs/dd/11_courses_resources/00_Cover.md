---
title: "Cover"
order: 0
dd_id: "011"
api_name: "Lấy danh sách tài nguyên"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Study2Work — API Detail Design

## Thông tin tài liệu

| Thuộc tính | Giá trị |
|---|---|
| Project/System | `Study2Work — Online Learning System` |
| Module | `GUEST` |
| Loại tài liệu | `API Detail Design` |
| API ID | `011` |
| API name | `Lấy danh sách tài nguyên` |
| HTTP method | `GET` |
| Endpoint | `/api/v1/courses/{course_id}/resources` |
| Version | `V1` |
| Status | `Published` |
| Implementation in current source | `VERIFIED` |
| Created by | `Đào Văn Hùng` |
| Created date | `2026-08-29` |
| Updated date | `2026-12-20` |

## Nguồn triển khai

- [`app/api/v1.py`](../../../app/api/v1.py) — route registration.
- [`api_11_courses_resources`](../../../app/modules/guest/api_11_courses_resources/) — module được route gọi trực tiếp.
- Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.
- Chi tiết request/response/persistence: [Overview](./02_Overview.md), [Request](./03_Request.md), [Response](./04_Response.md), [Data Mapping](./05_Data_Mapping.md), [Error](./06_Error.md).
