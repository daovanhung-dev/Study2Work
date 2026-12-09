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
| API ID | 15 |
| Module | STUDENT / LEARNING & INTERACTION |
| Method | GET |
| Endpoint | /api/v1/courses/{course_id}/enrollment-status |
| Purpose | Kiểm tra trạng thái enrollment liên quan đến course |
| Consumer/Actor | Student hiện tại |
| Authentication | Bearer JWT |
| Authorization | Role Student; lấy user identity từ JWT subject |
| Basis | DIRECT — API catalog sau khi xử lý finding ST-04, shared Student auth source và AC-12 |
| Status | Draft — Needs Confirmation |
| Completion | PARTIALLY COMPLETED |
| Decision status | PARTIALLY RESOLVED — identity source và 401/403/404 semantics được chốt; published-course và duplicate-enrollment rules vẫn mở |
| Transaction | N/A — read-only API |
| Side effects | N/A — không có mutation hoặc external side effect |

## Sources

- [list_api.md](../../../../../docs/lists/list_api.md) — API #15 method, path, Student Bearer access, Enrollment response và status/error contract.
- [AC_02_STUDENT_LEARNING.drawio](../../../docs/diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio) — AC-12 sequence.
- [00_AC_API_INDEX.md](../../../docs/diagrams/AC_UNICA/00_AC_API_INDEX.md) — AC-12 mapping.
- [DB.sql](../../../../../infra/postgres/study-server/DB.sql) — courses và enrollments columns.
- [DB_UNICA_TABLES.md](../../../docs/diagrams/DB_UNICA_TABLES.md) — enrollment relationship.
- [v1.py](../../../app/api/v1.py) — current source registers API #15; see the T004 implementation addendum.

## Tables read

- courses — dùng để xác định course tồn tại; PUBLISHED predicate là evidence từ AC-12 nhưng cần confirmation cho API #15.
- enrollments — source-backed response fields id, user_id, course_id, status, enrolled_at, completed_at.

## Tables write

- N/A — read-only API; không có DB mutation.

## Mục chú ý

- API #15 yêu cầu Student Bearer; shared auth errors giữ nguyên 401/403 thay vì bị đổi thành 404.
- Enrollment được truy vấn theo user ID trong JWT và course_id từ path; không nhận user identity từ query/body/header bổ sung.
- HTTP 404 chỉ đại diện course không tồn tại hoặc enrollment của Student hiện tại không tồn tại.
- enrollments.status là VARCHAR(20); enum business chưa được source xác nhận.

## Assumptions

- course_id chỉ được lấy từ path và parse thành int64.
- Không invent min/max hoặc positive-number rule ngoài contract.
- Không trả một enrollment chọn ngẫu nhiên khi selection predicate chưa được khóa.

## Conflicts

- RESOLVED 2026-12-05: API catalog và client contract đã đổi sang Student Bearer, loại bỏ mơ hồ user identity khiến ST-04 mở nhầm CTA enrollment.
- PLAN/CANONICAL DISCREPANCY: Một dòng trong execution plan ghi thiếu suffix `/enrollment-status`; list_api.md, AC index và diagram xác nhận endpoint canonical có suffix này. DD follows canonical source.
- SOURCE_REQUIRED: PUBLISHED course predicate và duplicate enrollment handling vẫn cần chốt.
- RUNTIME_STATUS: route/module/query are wired locally; focused API #15 source tests pass 11 cases. Live database and deployment are unverified.

## Security note

- Dùng shared Student auth helper; không nhận identity khác từ request fields.
- Không expose thêm user data ngoài Enrollment contract.
- Không trả raw SQL, stack trace hoặc internal DB details.

## Performance note

- Course lookup có thể dùng courses.id.
- Enrollment lookup có thể cần enrollments.course_id; index/unique selection policy chưa được source xác nhận.
- Không thiết kế cache hoặc pagination vì contract không yêu cầu.

## Current source addendum — T004

Current Study implementation requires Student Bearer authentication and scopes the enrollment query to the authenticated user. Shared auth failures now pass through as 401 for missing/invalid identity and 403 for a non-Student role; 404 remains for missing course/enrollment. The response still contains the current user's latest enrollment row (`ORDER BY e.id DESC LIMIT 1`), so duplicate-enrollment selection remains a documented open question. The local regression suite passes 11 tests; live database/deployment behavior is not verified.

---
## Phụ lục đối chiếu template Markdown

- Template: ../../../../../.agents/skills/create_dd_api/docs/dd/DD_API_Template_MD/02_Overview.md.
- Sheet logic: Overview.
