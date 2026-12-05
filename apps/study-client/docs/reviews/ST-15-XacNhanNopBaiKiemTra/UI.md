# ST-15 — Xác nhận nộp bài kiểm tra

## Tóm tắt

- Phạm vi: giao diện ST-15 so với DD, Stitch và Angular template/styles hiện tại.
- Kết quả: 2 lỗi giao diện đã xác nhận; 1 nhóm dữ liệu còn thiếu hợp đồng.
- Kiểm tra: đã đọc test source của ST-15 và route Student; không chạy test.

## Phát hiện

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #5, #6 | Dimmed quiz backdrop; Confirmation dialog surface | **BUG ĐÃ XÁC NHẬN:** Stitch đặt hộp xác nhận giữa bài thi đang bị làm mờ ([ảnh thiết kế](../../../docs/screen_stitch/03_student/ST-15_xac-nhan-nop-bai-kiem-tra/screen.png)); source hiện render breadcrumb và một section trong trang riêng, không có backdrop hay dialog surface ([template](../../../src/app/features/student/ST15/pages/st15-page.html#L1-L5), [styles](../../../src/app/features/student/ST15/pages/st15-page.css#L1-L9)). Bố cục hiện tại không khớp hai marker #5–#6. DD còn để mở dialog semantics, focus và cách đóng; nhận định này chỉ nói về khác biệt thị giác. **ĐÃ FIX (2026-12-05):** Page có backdrop phủ toàn viewport, blur nền phía sau và surface xác nhận 700px ở giữa theo ảnh Stitch; source review giữ nguyên dạng section và không thêm role dialog, aria-modal hay cơ chế đóng/focus chưa được duyệt ([template](../../../src/app/features/student/ST15/pages/st15-page.html), [styles](../../../src/app/features/student/ST15/pages/st15-page.css), [ảnh Stitch](../../../docs/screen_stitch/03_student/ST-15_xac-nhan-nop-bai-kiem-tra/screen.png)). |
| 2 | #6 | Confirmation dialog surface / page landmark | **BUG ĐÃ XÁC NHẬN:** `StudentLayout` đặt router outlet bên trong `<main>` ([layout](../../../src/app/layouts/student/student-layout.html#L117-L123)) và ST-15 cũng tạo thêm `<main>` ở page root ([template](../../../src/app/features/student/ST15/pages/st15-page.html#L1)). Main landmark không nên lồng một main landmark khác; cấu trúc này làm landmark điều hướng của trình đọc màn hình không rõ ràng. Dùng section/container cho một trong hai lớp. **ĐÃ FIX (2026-12-05):** Page root dùng `div` và chỉ StudentLayout giữ landmark chính; regression spec kiểm tra page không tự render `<main>` ([template](../../../src/app/features/student/ST15/pages/st15-page.html), [spec](../../../src/app/features/student/ST15/pages/st15-page.spec.ts)). |
| 3 | #11–#16 | Answer summary; Remaining-time strip; Synced-answer status; Exam rules | **CHƯA ĐỦ BẰNG CHỨNG:** template chưa hiển thị các nhóm này, nhưng DD xác định các số và trạng thái trong ảnh là dữ liệu mẫu, chưa có nguồn timer/summary hoặc policy được duyệt ([DD event EV-06](../../../docs/dd_screens/ST-15-XacNhanNopBaiKiemTra/02-events.md#L66-L73)). Chưa thể kết luận việc thiếu các trường này là lỗi cho đến khi chốt data handoff và nguồn dữ liệu. |
