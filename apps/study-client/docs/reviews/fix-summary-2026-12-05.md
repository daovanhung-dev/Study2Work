# Tóm tắt nội dung đã sửa — Study Web

**Ngày:** 2026-12-05  
**Phạm vi:** các finding đã ghi trong `apps/study-client/docs/reviews`.

Trong các review report có 55 dòng finding được xác nhận: **46 dòng đã sửa** và **9 dòng đang chờ quyết định contract/sản phẩm**. Số liệu đếm theo dòng report; một vấn đề có thể được ghi ở cả UI và events. Các dòng đã sửa được đánh dấu `ĐÃ FIX (2026-12-05)` và rà soát lại ngay trong report của màn hình.

## Admin

- **AD-02:** Chuyển màu riêng sang semantic tokens hiện có. [UI review](./AD-02-DanhSachNguoiDung/UI.md)
- **AD-03:** Chuẩn hóa màu và focus theo tokens; khi API #69 trả 404, quay về danh sách AD-02. [UI review](./AD-03-ChiTietNguoiDung/UI.md) · [events review](./AD-03-ChiTietNguoiDung/events.md)
- **AD-04:** Chuẩn hóa màu/focus; tăng cỡ chữ mô tả, cảnh báo, trợ giúp và điều khiển liên quan lên 16px. [UI review](./AD-04-ChinhSuaNguoiDung/UI.md)
- **AD-05:** Thay nội dung kỹ thuật bằng lời giải thích cho người dùng; chuyển màu sang semantic tokens; tăng phần giải thích lên 16px và nút lên 44px. [UI review](./AD-05-KhoaMoKhoaXoaTaiKhoan/UI.md)
- **AD-06:** Dùng semantic tokens cho banner; khóa chọn Mentor và submit khi tải danh sách Mentor lỗi; chỉ coi API #104 thành công khi HTTP status là 201. [UI review](./AD-06-DanhSachKhoaHocQuanTri/UI.md) · [events review](./AD-06-DanhSachKhoaHocQuanTri/events.md)

## Shared và xác thực

- **SH-01:** Dùng ID ổn định để theo dõi từng danh mục và khóa học trong danh sách. [UI review](./SH-01-TrangGioiThieuStudyVariant1/UI.md)
- **SH-04:** Thêm biểu tượng thư trang trí cho các trạng thái xác thực email, giữ nhãn văn bản làm nội dung accessible. [UI review](./SH-04-HandoffXacThucEmail/UI.md)
- **SH-05:** Chỉ cho phép return target `/` hoặc `/courses`; target khác hoặc không có target sẽ giữ người dùng ở màn hình khôi phục. [Events review](./SH-05-KhongDuQuyenSessionHetHan/events.md)
- **SH-07:** Gắn yêu cầu API #18 với role tạo tác vụ; không gửi request nếu session của role đó thiếu hoặc ngữ cảnh session mơ hồ. [Events review](./SH-07-TheoDoiTacVuBatDongBo/events.md)

## Student

- **ST-01, ST-08, ST-17, ST-22, ST-23:** Tăng chiều cao tối thiểu của nút API dùng chung lên 44px; riêng ST-23 cũng tăng các nút phân trang lên 44px. [ST-01 UI](./ST-01-TongQuanHocVien/UI.md) · [ST-08 UI](./ST-08-KhoaHocCuaToi/UI.md) · [ST-17 UI](./ST-17-ChiTietBaiTap/UI.md) · [ST-22 UI](./ST-22-ThanhTichVaChungNhan/UI.md) · [ST-23 UI](./ST-23-DanhSachThaoLuan/UI.md)
- **ST-02:** Đặt tên accessible cho trạng thái tải hồ sơ và bỏ liên kết tới heading chưa được render. [UI review](./ST-02-HoSoCaNhan/UI.md)
- **ST-03:** Biến “Khóa học của tôi” thành liên kết tới ST-08. [UI review](./ST-03-ChinhSuaHoSoAvatar/UI.md) · [events review](./ST-03-ChinhSuaHoSoAvatar/events.md)
- **ST-04 / GS-03 / ST-05:** Đưa truy cập API #08 vào `CourseDetailService` trung lập trong shared course catalog để các màn hình dùng chung không phụ thuộc service riêng của GS-03. [ST-04 events review](./ST-04-KiemTraGhiDanhTruocDangKy/events.md) · [ST-05 data-access note](../../src/app/features/student/ST05/data-access/README.md)
- **ST-06 và ST-07:** Bỏ landmark `<main>` lồng; StudentLayout tiếp tục sở hữu landmark nội dung chính. [ST-06 UI](./ST-06-ThucHienThanhToan/UI.md) · [ST-07 UI](./ST-07-KetQuaDangKyKhoaHoc/UI.md)
- **ST-08:** Đánh dấu liên kết đang hoạt động bằng `aria-current="page"`. [UI review](./ST-08-KhoaHocCuaToi/UI.md)
- **ST-09:** Dùng authenticated portal shell; chỉ hiện retry khi `courseId` hợp lệ, tránh request khi ID sai. [UI review](./ST-09-TongQuanKhoaDangHoc/UI.md) · [events review](./ST-09-TongQuanKhoaDangHoc/events.md)
- **ST-10:** Liên kết nút bắt đầu học bị disable với phần giải thích qua `aria-describedby`; chỉ hiển thị liên kết khi lý do đang có mặt. [UI review](./ST-10-KiemTraQuyenVaBatDauHoc/UI.md)
- **ST-11:** Dùng Student shell `legacy` có sẵn để cung cấp điều hướng về khóa học, tổng quan và tiến độ. [UI review](./ST-11-TrinhHocBaiLessonPlayer/UI.md) · [events review](./ST-11-TrinhHocBaiLessonPlayer/events.md)
- **ST-13:** Bỏ tiêu đề quiz và số câu hỏi bị lặp. [UI review](./ST-13-GioiThieuBaiKiemTra/UI.md)
- **ST-14:** Đánh dấu câu hiện tại bằng `aria-current="step"`. [UI review](./ST-14-LamBaiKiemTra/UI.md)
- **ST-15:** Căn surface xác nhận ở giữa trên backdrop tối/blur theo Stitch; bỏ landmark `<main>` lồng; không hiện trạng thái/kết quả nộp giả với attempt ID sai; HTTP 409 trở thành lỗi conflict chung, không bị hiểu là đã nộp. [UI review](./ST-15-XacNhanNopBaiKiemTra/UI.md) · [events review](./ST-15-XacNhanNopBaiKiemTra/events.md)
- **ST-16:** Chỉ hiện retry kết quả khi attempt ID hợp lệ. [UI review](./ST-16-KetQuaBaiKiemTra/UI.md) · [events review](./ST-16-KetQuaBaiKiemTra/events.md)
- **ST-17:** Bỏ landmark `<main>` lồng; nút retry kế thừa chiều cao 44px từ style dùng chung. [UI review](./ST-17-ChiTietBaiTap/UI.md)
- **ST-20:** Đổi empty-state để nói dữ liệu tiến độ chưa khả dụng, không khẳng định người học chưa có dữ liệu tiến độ. [UI review](./ST-20-TongQuanTienDo/UI.md)
- **ST-22:** Giới hạn và căn giữa khung nội dung ở 1120px; dùng focus token `--ocean-primary`; các nút retry kế thừa chiều cao 44px. [UI review](./ST-22-ThanhTichVaChungNhan/UI.md)
- **ST-25:** Hiển thị `course_id` trong phần thông tin chủ đề dưới dạng “Khóa học #<id>”, không suy ra tên hoặc route khóa học. [UI review](./ST-25-ChiTietThreadVaPhanHoi/UI.md)

## Finding đang chờ quyết định

Các hành vi dưới đây chưa đổi vì API/DD chưa chốt đủ contract để sửa an toàn:

- **SH-02 / API #04:** cùng HTTP 401 được dùng cho nhiều nguyên nhân; thiếu discriminator hoặc policy refresh/xóa session.
- **ST-04 / API #15:** chưa phân biệt 404 do chưa có enrollment với lỗi Student identity.
- **ST-13 / API #28/#29:** chưa có rule được duyệt để xác định quiz được xem, được bắt đầu hoặc đang mở.
- **ST-17 / API #33:** chưa chốt biểu diễn int64 trong JSON.
- **ST-21 / API #37:** còn mở DTO, công thức tổng hợp lesson/quiz/assignment và biểu diễn ID int64.
- **ST-24 / API #20/#40:** còn lệch DTO course list và kiểu dữ liệu nội dung discussion.

Các chi tiết và bằng chứng nằm trong [SH-02 events](./SH-02-DangNhap/events.md), [ST-04 events](./ST-04-KiemTraGhiDanhTruocDangKy/events.md), [ST-13 events](./ST-13-GioiThieuBaiKiemTra/events.md), [ST-17 events](./ST-17-ChiTietBaiTap/events.md), [ST-21 events](./ST-21-TienDoTheoKhoaHoc/events.md) và [ST-24 events](./ST-24-TaoCauHoiChuDe/events.md).

## Kiểm chứng

- 25 focused spec files: **105 tests passed**.
- Study Web production build: **passed**, kèm cảnh báo budget kích thước stylesheet.
- Rà soát từng màn hình dựa trên source hiện tại, DD và thiết kế liên quan; runtime đã deploy không được kiểm chứng trong task này.
- Worklog chi tiết: [fix-study-review-findings](../../../../.agents/worklog/2026-12-05/fix-study-review-findings.md).
