---
title: "Cover"
order: 0
dd_id: "018"
api_name: "Theo dõi tác vụ bất đồng bộ"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Study2Work — API Detail Design

## Thông tin tài liệu

| Thuộc tính | Giá trị |
|---|---|
| Project/System | `Study2Work — Online Learning System` |
| Module | `SHARED` |
| Loại tài liệu | `API Detail Design` |
| API ID | `018` |
| API name | `Theo dõi tác vụ bất đồng bộ` |
| HTTP method | `GET` |
| Endpoint | `/api/v1/operations/{operation_id}` |
| Version | `V1` |
| Status | `Published` |
| Implementation in current source | `VERIFIED` |
| Created by | `Đào Văn Hùng` |
| Created date | `2026-10-11` |
| Updated date | `2026-12-20` |

## Nguồn triển khai

- [`app/api/v1.py`](../../../app/api/v1.py) — route registration.
- [`api_18_operations`](../../../app/modules/shared/api_18_operations/) — module được route gọi trực tiếp.
- Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.
- Chi tiết request/response/persistence: [Overview](./02_Overview.md), [Request](./03_Request.md), [Response](./04_Response.md), [Data Mapping](./05_Data_Mapping.md), [Error](./06_Error.md).
