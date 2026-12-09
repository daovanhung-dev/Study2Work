---
title: "Overview"
order: 2
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "Overview"
format: markdown
---

# Overview

## Khái quát

| Thuộc tính | Giá trị |
|---|---|
| API ID | 20 |
| Module | STUDENT / LEARNING & INTERACTION |
| Method | GET |
| Endpoint | /api/v1/users/me/courses |
| Purpose | Nạp danh sách khóa học Student đã đăng ký |
| Consumer/Actor | Student |
| Authentication | Bearer JWT |
| Authorization | role=Student |
| Basis | DIRECT — approved design contract; AC-13 flow; checked-in DB design evidence |
| Status | Draft — Needs Confirmation |
| Completion | PARTIALLY COMPLETED |
| Decision status | Response DTO follows the current catalog; pagination/filter policy remains Draft |
| Current source state | Student route/module/query are source-wired; no focused API #20 test package was found. Deployed runtime is unverified. |
| Transaction | N/A — read-only API |
| Side effects | N/A — không có DB mutation hoặc external side effect |

## Sources

- [list_api.md](../../../../../docs/lists/list_api.md) — API #20 contract, shared schemas và business codes.
- [00_AC_API_INDEX.md](../../diagrams/AC_UNICA/00_AC_API_INDEX.md) — API mapping trong AC-12 và AC-13.
- [AC_02_STUDENT_LEARNING.drawio](../../diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio) — AC-13 sequence: courses, progress, client merge và empty state.
- [DB_UNICA_TABLES.md](../../diagrams/DB_UNICA_TABLES.md) — Enrollment/Course relations và trạng thái query design.
- [DB.sql](../../../../../infra/postgres/study-server/DB.sql) — checked-in columns cho courses, enrollments và lesson_progress.
- [v1.py](../../../app/api/v1.py) — current API #20 route registration.
- [auth.py](../../../app/utils/auth.py) — current reusable Bearer/JWT và Student guard.
- [responses.py](../../../app/core/responses.py) — current Study response envelope implementation.
- [API #20 module](../../../app/modules/student/api_20_users_me_courses/) — current response model, query and handler.
- [API #19 DD](../19_courses_enrollments/05_Data_Mapping.md) — enrollment create flow; không mở rộng mutation sang API #20.

## Tables read

- enrollments — quan hệ user/course; API catalog DB guide đánh dấu query #20 là DESIGN_ONLY.
- courses — thông tin khóa học; AC-13 yêu cầu JOIN với Enrollment.
- users — chưa được xác định là bảng đọc của endpoint; không suy ra chỉ từ response type UserProfile.

## Tables write

- N/A — read-only API.

## Mục chú ý

- Catalog and current source/client use `ApiEnvelope<Page<CourseSummary>>` with `items` and `pagination`; this resolves the former UserProfile/course-list DTO discrepancy.
- AC-13 gọi API #21 riêng để lấy progress rồi client ghép với khóa học. API #21 nằm ngoài scope DD này.
- Contract không xác định status filter áp lên Enrollment hay Course, giá trị hợp lệ, cách phân trang, thứ tự kết quả hoặc shape khi rỗng.
- Current helper có thể parse JWT sub là số dương và yêu cầu role STUDENT; việc dùng user ID đó làm predicate enrollments.user_id của API #20 chưa được runtime xác minh.
- The current API #20 response is a course projection, not a user profile. It does not include API #21 progress; AC-13 still assigns that merge to the client.
- Current source has a route/module/query, but no focused API #20 test package or deployed runtime was verified.

## Assumptions

- The task-local response resolution follows the current catalog and source: `ApiEnvelope<Page<CourseSummary>>`.
- Enrollment and Course are source-backed relations in the current query. Exact status/page semantics remain under review and are not treated as product approval.
- Không áp đặt filter Course PUBLISHED, enum status, default, page size, order, hoặc response pagination.
- Empty state là hành vi UI trong diagram; wire response rỗng của endpoint chưa được mô tả.

## Conflicts

- The former `UserProfile` vs course-list discrepancy is resolved in the current catalog, server model and client projection.
- AC-13 keeps Course + progress merging at the client; API #20 does not supply course progress.
- SOURCE_REQUIRED: status filter, pagination, empty response và predicate từ JWT sang enrollments.user_id.
- RUNTIME_STATUS: current route/module/query are source-wired; focused API #20 tests, deployed database and runtime are unverified.

## Security note

- Design contract yêu cầu Bearer JWT và role Student.
- API #20 calls the current Student identity validation and binds the parsed user ID to `enrollments.user_id`; this is local source evidence, not deployment verification.
- Response của API #20 không được tự thêm thông tin profile hoặc user ngoài schema contract đang khai báo.

## Performance note

- AC-13 mô tả join Enrollment + Course; không có query, index, sort hoặc page-size policy runtime đã xác minh.
- Không đưa ra LIMIT/OFFSET, caching hoặc performance target khi contract chưa chỉ định.

---
## Phụ lục đối chiếu template Markdown

- Template: [02_Overview.md](../../../../../.agents/skills/create_dd_api/docs/dd/DD_API_Template_MD/02_Overview.md).
- Sheet nguồn: Overview.
