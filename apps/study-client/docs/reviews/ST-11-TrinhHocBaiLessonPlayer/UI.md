# Review UI — ST-11 Trình học bài

Phạm vi: đối chiếu UI của ST-11 với Stitch và DD màn hình. Đây là review theo source; browser runtime chưa được xác minh.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `ST11-EL-02`, `ST11-EL-12`, `ST11-EL-14` | Header back link và các liên kết footer “Tổng quan”, “Tiến độ” | **BUG ĐÃ XÁC NHẬN · P2 (độ khớp UI):** thiết kế/DD liệt kê back link ở header và hai liên kết này ở footer. Route ST-11 chọn `shell: 'portal'`; shell đó render header/footer portal, không render back link riêng và footer portal không có “Tổng quan” hoặc “Tiến độ”. Các marker nằm trong [UI table, header](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/01-ui-elements.md#L12), [footer marker #12](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/01-ui-elements.md#L22), [footer marker #14](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/01-ui-elements.md#L24) và [Stitch plan](../../screen_stitch/03_student/ST-11_trinh-hoc-bai-lesson-player/ST-11_PLAN.md#L16); source hiện tại ở [student.route.ts](../../../../../apps/study-client/src/app/features/student/student.route.ts#L163), [portal header](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L63) và [portal footer](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L141). Cần thống nhất shell của ST-11 với marker thiết kế hoặc cập nhật thiết kế được duyệt để phản ánh portal shell. **ĐÃ FIX (2026-12-05):** ST-11 dùng shell `legacy` đã có trong StudentLayout: header có link “Quay lại khóa học của bạn” tới `/student/courses`, footer có “Tổng quan” tới `/student` và “Tiến độ” tới `/student/progress`; route spec giữ shell được chọn ([route](../../../../../apps/study-client/src/app/features/student/student.route.ts#L163-L166), [StudentLayout header/footer](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L46-L59), [footer](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L132-L140), [route spec](../../../../../apps/study-client/src/app/features/student/student.route.spec.ts)). |

## Chưa đủ bằng chứng

- **CHƯA ĐỦ BẰNG CHỨNG:** Stitch chỉ cho thấy fallback tĩnh, không mô tả UI đã tải nội dung hoặc trạng thái player đang phát/tạm dừng. Vì vậy chưa thể kết luận placeholder, nội dung văn bản và các trạng thái player hiện có sai thiết kế tải thành công.
- DD hiện ghi implementation một phần; player, progress và bài tiếp theo đang bị chặn bởi contract còn mở. Không xem các phần này là bug UI đã xác nhận trong review này. Xem [current implementation](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/00-overview.md#L19) và [ảnh Stitch](../../screen_stitch/03_student/ST-11_trinh-hoc-bai-lesson-player/screen.png).

## Giới hạn xác minh

Đã đọc source và test source liên quan. Không chạy test/build/linter và không xác minh browser hoặc runtime live.
