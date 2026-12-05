---
title: "Overview"
order: 2
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "Overview"
format: markdown
dd_id: "37"
api_name: "Lấy tiến độ chi tiết course"
status: "Draft — Needs Confirmation"
---

# Overview

## Khái quát

| Thuộc tính | Giá trị |
|---|---|
| API ID | 37 |
| Module | STUDENT / LEARNING & INTERACTION |
| Method | GET |
| Endpoint | /api/v1/users/me/progress/{course_id} |
| Purpose | Đọc tiến độ chi tiết của Student trong một khóa học theo AC-18. |
| Consumer/Actor | Student |
| Authentication | Bearer JWT |
| Authorization | Student role và enrollment `ACTIVE` theo authenticated principal trong current source; đây là predicate DERIVED và cần owner confirmation. |
| Basis | APPROVED_DESIGN_CONTRACT; AC-18; candidate DB design |
| Status | Draft — Needs Confirmation |
| Current source state | Route/module/query and focused route tests are source-wired; browser/live DB/deployment remain unverified. |
| Transaction | N/A — GET read-only |
| Side effects | N/A — không có mutation được định nghĩa. |

## Sources

- [API catalog — API #37](../../../../../docs/lists/list_api.md) — method, path, actor, input, response và error contract.
- [AC/API index](../../diagrams/AC_UNICA/00_AC_API_INDEX.md) — mục AC-18 xác nhận actor, precondition, postcondition và ba API của flow.
- [AC-18 diagram](../../diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio) — luồng gọi API #37 sau khi chọn course và mô tả tổng hợp lesson, quiz, assignment.
- [DB table guide](../../diagrams/DB_UNICA_TABLES.md) — quan hệ và candidate columns cho progress/assessment.
- [DB ERD](../../diagrams/DB_UNICA_ERD.drawio) — candidate physical relations; ghi chú không có bảng course_progress.
- [Checked-in Study DDL](../../../../../infra/postgres/study-server/DB.sql) — design evidence, chưa xác minh với live schema.
- [API guidelines](../../../../../contracts/api-guidelines/README.md) — ApiEnvelope, error envelope và trace ID.
- API #21 progress DD, [Cover](../21_users_me_progress/00_Cover.md) và [Response](../21_users_me_progress/04_Response.md) — adjacent draft có ghi nhận gap UserProfile/progress.
- Current [Study router](../../../app/api/v1.py), [auth helper](../../../app/utils/auth.py), [API #37 view](../../../app/modules/student/api_37_users_me_progress_course/view.py) and [query](../../../app/modules/student/api_37_users_me_progress_course/query.py) — current local source.
- Canonical template: `.agents/skills/create_dd_api/docs/dd/DD_API_Template_MD/` — tám sheet theo thứ tự baseline.

## Tables read

- lesson_progress — candidate progress theo lesson của user.
- lessons — candidate relation lesson tới course.
- courses — candidate resource lookup theo course ID.
- quiz_attempts — candidate attempt/progress theo user và quiz.
- quizzes — candidate relation quiz tới course.
- assignment_submissions — candidate submission/progress theo user và assignment.
- assignments — candidate relation assignment tới course.

## Tables write

- N/A — API GET; không có insert, update hoặc delete.

## Mục chú ý

- AC-18 yêu cầu hiển thị dashboard tiến độ và thành tích; sau aggregate tiến độ tổng quan, Student chọn course để gọi API #37.
- AC-18 mô tả aggregate lesson + quiz + assignment progress nhưng không định nghĩa output fields/công thức. Current task-local implementation returns category counts and an equal-item overall percentage as a DERIVED resolution.
- API catalog now declares `ApiEnvelope<CourseProgress>` with decimal-string response `course_id`; the current local model/query implement those fields. Owner approval and live schema remain unverified.
- Current source gates on ACTIVE enrollment, includes PUBLISHED lessons/quizzes and all assignment rows (the checked-in candidate has no assignment publication status), and counts each resource once via `EXISTS`. See [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) for the local completion rules.

## Assumptions

- Student Bearer JWT, int64 path, current catalog response `CourseProgress`, and existing error set are kept.
- Task-local aggregate details are DERIVED from AC-18 and the checked-in candidate tables; they are not product-owner approval or live DB evidence.
- `CourseProgress.course_id` is serialized as a decimal string to preserve exact int64 values in JavaScript.

## Conflicts

- AC-18 does not prescribe the exact aggregate formula; current equal-item counts are DERIVED and await owner confirmation.
- Course DDL, table guide and live database may differ; the checked-in schema is candidate evidence only.
- ERD/table guide mô tả các quan hệ candidate; checked-in DDL cho phép NULL ở một số FK mà table guide mô tả là bắt buộc.

## Security note

- Path không nhận user_id; danh tính phải gắn với principal đã xác thực cho route /me, còn cách ánh xạ claim JWT sang user ID cần được xác nhận.
- Student role and ACTIVE enrollment are enforced in local source; the chosen enrollment rule and 404 masking need owner confirmation.
- Không được dùng course_id từ path làm căn cứ duy nhất để tiết lộ tiến độ của user khác.

## Performance note

- Current query uses bounded correlated aggregate subqueries over the content tables; no live schema, index, or latency verification is claimed.

---
---
## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `Overview`
- Dimension: `A1:BA10`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `4`
- Số vùng merge: `0`

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 1 | `A1` | 【Khái quát】 |  |
| 3 | `B3` | Get thông tin…. |  |
| 5 | `A5` | 【Mục chú ý】 |  |
| 7 | `B7` | Không có |  |

</details>
