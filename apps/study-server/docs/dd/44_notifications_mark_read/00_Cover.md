---
title: "Cover"
order: 0
dd_id: "044"
api_name: "Đánh dấu một thông báo đã đọc"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Study2Work — API Detail Design

## Thông tin tài liệu

| Thuộc tính | Giá trị |
|---|---|
| Project/System | `Study2Work — Online Learning System` |
| Module | `STUDENT` |
| Loại tài liệu | `API Detail Design` |
| API ID | `044` |
| API name | `Đánh dấu một thông báo đã đọc` |
| HTTP method | `PATCH` |
| Endpoint | `/api/v1/notifications/{notification_id}/read` |
| Version | `v1` |
| Status | `Published` |
| Implementation in current source | `VERIFIED` |
| Created by | `Đào Văn Hùng` |
| Created date | `2026-10-23` |
| Updated date | `2026-12-20` |

## Nguồn triển khai

- [`app/api/v1.py`](../../../app/api/v1.py) — route registration.
- [`api_44_notifications_mark_read`](../../../app/modules/student/api_44_notifications_mark_read/) — module được route gọi trực tiếp.
- Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.
- Chi tiết request/response/persistence: [Overview](./02_Overview.md), [Request](./03_Request.md), [Response](./04_Response.md), [Data Mapping](./05_Data_Mapping.md), [Error](./06_Error.md).
