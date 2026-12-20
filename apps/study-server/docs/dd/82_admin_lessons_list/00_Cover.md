---
title: "Cover"
order: 0
dd_id: "082"
api_name: "Lấy danh sách lesson"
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
| API ID | `082` |
| API name | `Lấy danh sách lesson` |
| HTTP method | `GET` |
| Endpoint | `/api/v1/admin/lessons` |
| Version | `**1.1**` |
| Status | `Published` |
| Implementation in current source | `VERIFIED` |
| Created by | `Đào Văn Hùng` |
| Created date | `**2026-10-24**` |
| Updated date | `2026-12-20` |

## Nguồn triển khai

- [`app/api/v1.py`](../../../app/api/v1.py) — route registration.
- [`api_82_admin_lessons_list`](../../../app/modules/admin/api_82_admin_lessons_list/) — module được route gọi trực tiếp.
- Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.
- Chi tiết request/response/persistence: [Overview](./02_Overview.md), [Request](./03_Request.md), [Response](./04_Response.md), [Data Mapping](./05_Data_Mapping.md), [Error](./06_Error.md).
