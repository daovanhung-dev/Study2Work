# AD-03 — Review giao diện

Đối chiếu DD/Stitch với template và CSS Angular hiện tại. `BUG ĐÃ XÁC NHẬN` là sai lệch có bằng chứng; `CHƯA ĐỦ BẰNG CHỨNG` là điểm DD còn mở, chưa thể kết luận source sai.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #9, #11–12, #14–20, #22, #24–26 | Badge API, tiêu đề, thẻ thông tin, hành động quản trị và các dòng hồ sơ | **BUG ĐÃ XÁC NHẬN — màu riêng chưa dùng semantic token.** CSS của AD-03 tự đặt nhiều màu như `#edf2f9`, `#101c32`, `#1763df` và RGB cho bóng/focus. Quy tắc Study Web yêu cầu dùng semantic token nhất quán thay vì thêm mã màu riêng; focus ring cũng cần theo token đã quy định. Vì vậy màu và trạng thái focus của trang có thể lệch khỏi giao diện chung. Bằng chứng: [màu badge và hero](../../../src/app/features/admin/AD03/pages/ad03-page.css#L8), [màu nội dung và hành động](../../../src/app/features/admin/AD03/pages/ad03-page.css#L24), [màu focus](../../../src/app/features/admin/AD03/pages/ad03-page.css#L34), [quy tắc token](../../../../../.agents/web-study/design.md#L47). |
| 2 | #20, #24 | Địa chỉ email và số điện thoại | **CHƯA ĐỦ BẰNG CHỨNG — chưa có quyết định hiển thị PII.** Trang đang đưa email và số điện thoại từ response vào hồ sơ. DD xác định đây là dữ liệu cá nhân nhưng chưa chốt quyền được xem đầy đủ hay cần che một phần, nên chưa thể kết luận cách hiển thị hiện tại là sai. Cần xác nhận chính sách trước khi duyệt UI. Bằng chứng: [mapping email/phone](../../../src/app/features/admin/admin-screen-renderers.ts#L18), [render các dòng hồ sơ](../../../src/app/features/admin/AD03/pages/ad03-page.html#L42), [giới hạn PII trong DD](../../dd_screens/AD-03-ChiTietNguoiDung/04-api-integration.md#L23), [câu hỏi còn mở](../../../../../apps/study-server/docs/dd/69_admin_user_detail/OPEN_QUESTIONS.md#L9). |

