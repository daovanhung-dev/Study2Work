---
title: "Cover"
order: 0
dd_id: "083"
api_name: "Lấy lesson detail"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Study2Work — API Detail Design

## Thông tin tài liệu

| Thuộc tính | Giá trị |
|---|---|
| Project/System | `Study2Work — Online Learning System` |
| Module | `ADMIN` |
| Loại tài liệu | `API Detail Design` |
| API ID | `083` |
| API name | `Lấy lesson detail` |
| HTTP method | `GET` |
| Endpoint | `/api/v1/admin/lessons/{lesson_id}` |
| Version | `**1.0**` |
| Status | `Published` |
| Implementation in current source | `VERIFIED` |
| Created by | `Đào Văn Hùng` |
| Created date | `**2026-10-24**` |
| Updated date | `2026-12-20` |

## Nguồn triển khai

- [`app/api/v1.py`](../../../app/api/v1.py) — route registration.
- [`api_83_admin_lesson_detail`](../../../app/modules/admin/api_83_admin_lesson_detail/) — module được route gọi trực tiếp.
- Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.
- Chi tiết request/response/persistence: [Overview](./02_Overview.md), [Request](./03_Request.md), [Response](./04_Response.md), [Data Mapping](./05_Data_Mapping.md), [Error](./06_Error.md).
