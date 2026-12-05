# SH-03 — Review giao diện

## Tóm tắt

- Phạm vi: rà soát hiện trạng màn đăng ký tại `/register`, đối chiếu 7 marker với DD và thiết kế Stitch.
- Kết quả: không có lỗi UI được xác nhận trong phạm vi source đã đọc.
- Kiểm tra: đã đọc DD, template, component, CSS và test source liên quan; không chạy test, build, linter hoặc scanner.

## Trạng thái tiêu chí

- Tuân thủ quy tắc: Không thấy vấn đề trong phạm vi đã review.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review; màn dùng tuyến Shared và Study API client.
- Mã sạch và dễ bảo trì: Không thấy vấn đề cần xử lý trong phạm vi đã review.
- Bảo mật: Không thấy vấn đề UI trong phạm vi đã review; password được xóa khỏi form sau khi tạo tài khoản và không nằm trong handoff SH-04.

## Phát hiện

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|

Không có vấn đề cần xử lý trong phạm vi đã review.

## Đối chiếu

- Markers #1–#7 trong [DD UI Elements](../../dd_screens/SH-03-DangKyHocVien/01-ui-elements.md) được đối chiếu với [template SH-03](../../../src/app/features/shared/SH03/pages/sh03-page.html), [component](../../../src/app/features/shared/SH03/pages/sh03-page.ts) và [CSS màn hình](../../../src/app/features/shared/SH03/pages/sh03-page.css): logo/nhận diện, heading, ba trường nhập, nút tạo tài khoản và liên kết đăng nhập đều có trong source.
- [Ảnh thiết kế sạch](../../dd_screens/SH-03-DangKyHocVien/images/screen-clean.png) và [mô tả Stitch](../../screen_stitch/01_shared_auth_system/SH-03_dang-ky-hoc-vien/SH-03.md) được dùng làm bằng chứng thiết kế. CSS có bố cục form hẹp căn giữa, trạng thái focus-visible, lỗi gắn với trường và điều chỉnh padding ở màn hình hẹp.
- Source có trạng thái đang gửi, lỗi trường/lỗi chung và trạng thái tạo tài khoản thành công. Nội dung thành công nói rõ giao diện chưa xác nhận email đã được gửi; thông tin thử nghiệm được nêu riêng.

## Giới hạn và điểm còn mở

- CHƯA ĐỦ BẰNG CHỨNG — Đã đối chiếu source với thiết kế; không có ảnh chụp hiện trạng hoặc kiểm tra tương tác trên trình duyệt trong lượt review này, nên chưa xác nhận mức khớp trực quan khi chạy.
- CHƯA ĐỦ BẰNG CHỨNG — Chính sách độ dài/ký tự password và trạng thái tài khoản sau đăng ký còn mở trong [câu hỏi API #01](../../../../study-server/docs/dd/01_auth_register/OPEN_QUESTIONS.md); không xem khác biệt chưa được phê duyệt là lỗi UI.

