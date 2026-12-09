# Review events — ST-21 Tiến độ theo khóa học

Phạm vi: event, route, API #37, auth và liên kết màn hình theo source hiện tại. DD/API vẫn có các rule DERIVED cần owner confirmation; runtime triển khai chưa được xác minh.

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | ST21-EV-05 / ST21-EV-06 — Empty state and continue-to-lesson flow ([DD navigation](../../dd_screens/ST-21-TienDoTheoKhoaHoc/06-navigation.md#L63)) | `CHƯA ĐỦ BẰNG CHỨNG` — API #37 returns only a course aggregate and has no `lesson_id`; template has no lesson row/link. The route still cannot hand off an item to ST-10/ST-11. The course-progress API/DD does not define per-lesson data or selection, so this remains unconfirmed ([response model](../../../../../apps/study-server/app/modules/student/api_37_users_me_progress_course/models.py#L1-L20), [template](../../../src/app/features/student/ST21/pages/st21-page.html#L26-L74)).

## Liên kết đã kiểm tra

- **Inbound:** ST-09 có link theo `courseId()` tới `/student/progress/:courseId` ([ST-09](../../../src/app/features/student/ST09/pages/st09-page.html#L107)); route Student ánh xạ đường dẫn đó tới ST21Page với API #37 ([route](../../../src/app/features/student/student.route.ts#L123)). ST-20 hiện không có link chọn course sang ST-21 ([ST-20](../../../src/app/features/student/ST20/pages/st20-page.html#L1)).
- **Outbound:** breadcrumb và CTA của ST-21 quay về `/student/progress` (ST-20) ([template](../../../src/app/features/student/ST21/pages/st21-page.html#L2)). Chưa có lesson handoff; route ST-10/ST-11 không được gọi từ template ST-21.
- **API/auth:** client GET descriptor and Student Bearer wrapper are source-wired; Study Server route/module are present. Local source does not verify deployed API/database/runtime.
- **Discrepancy:** older DD excerpts still preserve the pre-implementation snapshot and are explicitly marked historical; current source and the updated route inventory describe the source-wired aggregate. Runtime remains unverified.
