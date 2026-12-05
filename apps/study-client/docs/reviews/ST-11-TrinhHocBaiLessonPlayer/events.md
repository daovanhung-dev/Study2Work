# Review events — ST-11 Trình học bài

Phạm vi: trace sự kiện từ route/page đến API và màn ST-12 dựa trên source hiện tại.

| STT | Events | Mô tả bug |
|---:|---|---|

Không ghi nhận **BUG ĐÃ XÁC NHẬN** trong event/request flow của ST-11 theo source đã đọc.

## Source trace

| Event | Source hiện tại | Đánh giá |
|---|---|---|
| EV-01 — mở route | Route `/student/lessons/:lessonId` được đăng ký với `shell: 'portal'`; StudentLayout chỉ hiển thị nội dung sau khi có Student session. | Route và auth shell hiện diện trong source; chưa xác minh browser runtime. |
| EV-02 — nạp nội dung / thử lại | ST11Page theo dõi `paramMap`, hủy request cũ khi đổi ID, kiểm tra ID/business code/payload/status; service gọi API #24. StudentApiService lấy token và gắn Bearer. | Source wiring đã xác minh. [Page](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.ts#L43) · [API #24 service](../../../../../apps/study-client/src/app/features/student/ST11/data-access/st11-lesson.service.ts#L10) · [Bearer wrapper](../../../../../apps/study-client/src/app/core/http/student-api.service.ts#L23) |
| EV-03 — play/pause/media | Template hiện chỉ có placeholder video; chưa có media element hoặc handler phát/tạm dừng. | **CHƯA ĐỦ BẰNG CHỨNG** để gọi là bug: player và nguồn video chưa được chốt trong DD. [Template](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.html#L31) · [DD gate](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/00-overview.md#L23) |
| EV-04 — lưu progress #25 | ST-11 hiện không gọi #25; phần progress hiển thị gate. | **CHƯA ĐỦ BẰNG CHỨNG** để gọi là bug: DD xác nhận phần này chưa triển khai do contract progress còn mở. [Template](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.html#L54) · [API integration DD](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/04-api-integration.md#L37) |
| EV-05 — hoàn thành và bài kế tiếp #27 | Không có caller #27 trong ST-11 hiện tại. | **CHƯA ĐỦ BẰNG CHỨNG** để gọi là bug: flow hoàn thành/terminal còn bị gate trong DD. [Current DD](../../dd_screens/ST-11-TrinhHocBaiLessonPlayer/00-overview.md#L23) |
| EV-06 — tài liệu #26 | Link ST-11 chuyển cùng `lessonId` sang ST-12; ST12ResourcesService gọi API #26 với path parameter đó. | Source handoff đã xác minh. [ST-11 link](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.html#L41) · [ST-12 service](../../../../../apps/study-client/src/app/features/student/ST12/data-access/st12-resources.service.ts#L9) |
| EV-07 — quay lại khóa học | ST-11 dùng `shell: 'legacy'`; header back link và breadcrumb đều đi tới `/student/courses`. | Route binding có trong [StudentLayout](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L46-L59) và [page template](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.html#L1-L5); UI finding đã được sửa và ghi tại [UI.md](./UI.md). |
| EV-08 — footer navigation | StudentLayout legacy footer hiển thị `/student`, `/student/courses` và `/student/progress`. | Các link đúng với route targets trong DD; source ở [footer template](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L132-L140), không thấy request/API hỏng trong event này. |

## API #24 và trạng thái tài liệu

- Study Client gọi API #24 qua Student Bearer. Study Server đăng ký `GET /lessons/{lesson_id}`, xác thực Student, yêu cầu lesson/course `PUBLISHED` và enrollment `ACTIVE` hoặc `COMPLETED`, rồi trả Lesson. [Router](../../../../../apps/study-server/app/api/v1.py#L983) · [View](../../../../../apps/study-server/app/modules/student/api_24_lessons_detail/view.py#L82) · [Query](../../../../../apps/study-server/app/modules/student/api_24_lessons_detail/query.py#L3)
- **DISCREPANCY:** [API #24 overview](../../../../../apps/study-server/docs/dd/24_lessons_detail/02_Overview.md#L68) vẫn ghi `UNWIRED / NOT_FOUND`, trong khi router/module và [focused test source](../../../../../apps/study-server/tests/modules/student/api_24_lessons_detail/test_lessons_detail.py#L55) hiện có. API overview đang Draft; dùng source hiện tại làm bằng chứng wiring, không xem test source là kết quả chạy hoặc kết luận policy đã được duyệt.
- Test source của ST-11 và API #24 đã được đọc, không chạy. Browser/live runtime chưa được xác minh.

## Liên kết đã kiểm tra

Đã đọc lại hai báo cáo. Toàn bộ liên kết cục bộ và line anchor được kiểm tra là resolve tới file/dòng hiện có.
