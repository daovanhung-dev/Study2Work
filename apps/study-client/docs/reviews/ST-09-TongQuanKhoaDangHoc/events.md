# ST-09 — Events, API và route review

## Phạm vi

Trace các event từ template/component qua data-access, API descriptor, Study Server route và đích điều hướng. Đây là source review; runtime và deployed behavior chưa xác minh.

## Findings

| STT | Events | Mô tả bug |
|---|---|---|
| 1 | Nút “Thử lại” khi `courseId` không hợp lệ | **BUG ĐÃ XÁC NHẬN · P3.** Invalid route ID tạo error state ([component](../../../src/app/features/student/ST09/pages/st09-page.ts#L145)); template vẫn bind nút retry ([template](../../../src/app/features/student/ST09/pages/st09-page.html#L29)). Handler bỏ qua event khi `courseId()` là null ([handler](../../../src/app/features/student/ST09/pages/st09-page.ts#L80)), nên thao tác hiển thị không có effect. Test source hiện có chỉ kiểm tra luồng active course/progress, chưa bao phủ invalid route và retry ([spec](../../../src/app/features/student/ST09/pages/st09-page.spec.ts#L11)). **ĐÃ FIX (2026-12-05):** Retry được ẩn khi ID không hợp lệ; regression spec xác nhận không hiện nút và không gọi API #20/#37 ([template](../../../src/app/features/student/ST09/pages/st09-page.html), [spec](../../../src/app/features/student/ST09/pages/st09-page.spec.ts)). |
| 2 | ST09-EV-03 — tải progress qua API #37 | **CHƯA ĐỦ BẰNG CHỨNG.** Caller hiện chỉ gọi #37 sau khi #20 xác nhận course ACTIVE; response được kiểm tra trước khi render. Nhưng query #37 hiện đếm lesson PUBLISHED ([query](../../../../../apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py#L1)), trong khi DD AC-18 mô tả lesson + quiz + assignment và vẫn BLOCKED ([current contract status](../../dd_screens/ST-09-TongQuanKhoaDangHoc/04-api-integration.md#L14)). API catalog còn khai báo response `UserProfile`, không khớp source `CourseProgress` ([DD comparison](../../dd_screens/ST-09-TongQuanKhoaDangHoc/04-api-integration.md#L55)). Cần chốt aggregate/formula và response contract trước khi duyệt hành vi progress. |
| 3 | ST09-EV-06 — tiếp tục học qua ST-10 | **CHƯA ĐỦ BẰNG CHỨNG.** ST-10 cần `lessonId`, nhưng ST-09 chưa có chọn bài hay CTA; current template chỉ thông báo danh sách bài chưa khả dụng ([template](../../../src/app/features/student/ST09/pages/st09-page.html#L112)). Route ST-10 đã đăng ký ([route](../../../src/app/features/student/student.route.ts#L83)), song DD ghi API #22–#24 chưa có source và safe lesson handoff còn blocked ([API status](../../dd_screens/ST-09-TongQuanKhoaDangHoc/04-api-integration.md#L37)). Đây là gap so với mục tiêu DD, chưa đủ contract để xem là lỗi của một event đã được triển khai. |

## Liên kết đã kiểm tra

| Liên kết | Current source | Trạng thái |
|---|---|---|
| ST-08 → ST-09 | ST-08 đăng ký `/student/courses`; ST-09 đăng ký `/student/courses/:courseId` ([student routes](../../../src/app/features/student/student.route.ts#L73)). ST-09 breadcrumb/back links trở về danh sách khóa học. | Source wired; runtime chưa xác minh. |
| ST-09 → API #20 | Client gửi `status=ACTIVE` và `page` qua descriptor #20 ([caller](../../../src/app/features/student/ST09/data-access/st09-course-overview.service.ts#L16)); Study Server route hiện có ([route](../../../../../apps/study-server/app/api/v1.py#L3771)). Caller phân trang và match chính xác course trước khi nạp progress. | Source wired. Không tìm thấy focused test package #20 trong test inventory đã kiểm tra. |
| ST-09 → API #37 | Client truyền `course_id` qua descriptor #37 ([caller](../../../src/app/features/student/ST09/data-access/st09-course-overview.service.ts#L23)); route hiện có ([route](../../../../../apps/study-server/app/api/v1.py#L3831)). Test source #37 hiện có ([test source](../../../../../apps/study-server/tests/modules/student/api_37_users_me_progress_course/test_course_progress.py#L1)); không chạy test. | Source wired; response hiện chỉ biểu diễn lesson progress. |
| ST-09 → API #09 | ST-09 không gọi #09. DD/current source giữ #09 là public curriculum, không phải membership/access check. | Không được dùng để suy ra enrollment hoặc quyền mở bài. |
| ST-09 → ST-10 | Route `lessons/:lessonId/start` đăng ký; ST-09 chưa có lesson selection/CTA và #22–#24 chưa có current server source theo DD. | Đích route có source; event handoff chưa wired. |
| ST-09 → ST-21 | ST-09 template có link progress detail với courseId ([template](../../../src/app/features/student/ST09/pages/st09-page.html#L107)); route `progress/:courseId` đăng ký ([route](../../../src/app/features/student/student.route.ts#L123)). | Source wired; control không có marker trong Stitch static asset; runtime chưa xác minh. |

## Discrepancy và giới hạn

DD reconciliation 2026-11-21 ghi #20/#37 source-wired; một số trích đoạn thiết kế cũ bên dưới vẫn ghi `NOT_FOUND`. Current route/module/query source được ưu tiên cho hiện trạng. Catalog response #20/#37 vẫn ghi `UserProfile`, khác model thực tế. API #37 test source tồn tại; chỉ đọc, không chạy. Không xác minh deployment/runtime.
