# OPEN_QUESTIONS — API #37

**Status:** Draft — Needs Confirmation
**Endpoint:** GET /api/v1/users/me/progress/{course_id}

## Q-01 — Response schema cho tiến độ course

**Evidence:** API catalog now declares `ApiEnvelope<CourseProgress>` and current #37 source returns that progress-specific DTO; `UserProfile` has no progress fields.
**Impact:** The former catalog/source DTO mismatch is resolved for this task. The overall aggregate still needs owner confirmation because AC-18 does not define its exact fields or formula.
**Task-local resolution (2026-12-05):** Keep `CourseProgress` as the API #37 response. Its current fields are documented in [04_Response.md](./04_Response.md), and the catalog/source/client now agree. This resolves the confirmed DTO bug; the derived aggregate remains subject to owner confirmation.

## Q-02 — Tập dữ liệu và công thức aggregate

**Evidence:** [AC-18](../../diagrams/AC_UNICA/AC_02_STUDENT_LEARNING.drawio) names lesson, quiz, and assignment progress but does not define the formula. Checked-in DDL marks lesson/quiz publication status and has no assignment publication status.
**Impact:** The aggregate is now implemented with explicit task-local rules; those rules are not product-owner approval or live-schema evidence.
**Task-local resolution (2026-12-05):** Count PUBLISHED lessons and quizzes plus every assignment row (no assignment publication column exists in checked-in DDL). Count each resource once. A lesson is complete when the Student has an owned progress row with status `COMPLETED` or non-null `completed_at`; a quiz is complete when any owned attempt is `GRADED`; an assignment is complete when any owned submission is `SUBMITTED`. Overall progress is the floor of completed items / eligible items × 100, with equal item weights; an empty eligible set returns zero. These rules fix the missing aggregate finding and need owner confirmation.

## Q-03 — Chọn quiz attempt và assignment submission

**Evidence:** DB design allows multiple quiz attempts and assignment submissions per user and resource; API #31/#35 source records completion states.
**Impact:** Counting attempts directly would duplicate resources in the course denominator.
**Task-local resolution (2026-12-05):** Use `EXISTS` so each resource is counted once. Any owned quiz attempt in `GRADED` state completes that quiz; any owned assignment submission in `SUBMITTED` state completes that assignment. Attempts/submissions do not increase the denominator, and scores are not exposed by #37. Owner confirmation is pending.

## Q-04 — Enrollment và quyền truy cập course

**Evidence:** Current #37 source requires Student authentication and an ACTIVE enrollment for the authenticated principal. AC-18 only says the Student is logged in; it does not specify the enrollment predicate.
**Impact:** Access behavior is source-backed but remains a derived business rule.
**Task-local resolution (2026-12-05):** Preserve the current ACTIVE-enrollment gate and principal-bound progress reads. This prevents returning progress for a course without the current Student's enrollment; owner confirmation is pending. The separate 403/404 mapping remains in Q-05.

## Q-05 — Ý nghĩa 403, 404 và resource masking

**Evidence:** Catalog liệt kê cả 403 DESIGN_ACCESS_DENIED và 404 DESIGN_RESOURCE_NOT_FOUND. AC-18 không gắn các điều kiện cụ thể cho từng code.
**Impact:** Không rõ course không tồn tại, course ngoài quyền truy cập hay dữ liệu tiến độ không tồn tại trả code nào.
**Decision needed:** Quy định mapping từng điều kiện và liệu resource ngoài quyền có bị mask thành 404 không.

## Q-06 — Course hợp lệ nhưng chưa có tiến độ

**Evidence:** AC/API does not define the response for an ACTIVE-enrolled course with no eligible content.
**Impact:** The client needs a consistent empty aggregate without treating missing access as zero progress.
**Task-local resolution (2026-12-05):** Return HTTP 200 with `CourseProgress`, all counts and `progress_percent` set to 0, and `has_content: false` when the ACTIVE-enrolled course has no eligible lesson, quiz, or assignment. A missing course or missing ACTIVE enrollment continues to return the existing 404 path. Owner confirmation is pending.

## Q-07 — Path parse/range cho course_id

**Evidence:** Catalog khai báo course_id:int64! nhưng không có error 400/422 trong status set.
**Impact:** Framework/API gateway có thể xử lý path không parse được khác nhau.
**Decision needed:** Chốt miền hợp lệ và status/business code cho giá trị không parse/ngoài miền; nếu cần code mới, cập nhật catalog.

## Q-08 — Identity JWT và live schema

**Evidence:** Endpoint dùng /me nhưng catalog không nêu JWT claim mapping. DB guide/ERD là design; checked-in DB.sql chưa được đối chiếu live. Một số FK nullability giữa table guide và DDL khác nhau.
**Impact:** Chưa thể khóa predicate user_id hoặc tin cậy constraints khi thiết kế query.
**Decision needed:** Chốt principal-to-user mapping và xác minh schema/migration được áp dụng trước implementation.

## Q-09 — Projection UserProfile nếu catalog được giữ

**Evidence:** This question depended on the former `UserProfile` response. The catalog and current source now use `CourseProgress`; no profile projection is part of API #37.
**Resolution:** Not applicable after the Q-01 task-local resolution. The `UserProfile` field mapping is not added to this endpoint.

---
