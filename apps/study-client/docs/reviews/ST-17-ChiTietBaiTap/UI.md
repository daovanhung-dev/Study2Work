# UI Review — ST-17 Chi tiết bài tập

**Ngày:** 2026-12-05 · **Phạm vi:** Study Web ST-17 tại `/student/assignments/:assignmentId`; đối chiếu template, style, Study Web design guide, DD và Stitch.
**Kết quả:** Các khác biệt thiết kế còn thiếu contract chưa đủ bằng chứng để phân loại là lỗi UI. Không chạy test/build trong review.

## Trạng thái tiêu chí
- Tuân thủ quy tắc: Không ghi nhận vấn đề chưa xử lý trong phạm vi UI đã đối chiếu.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review.
- Mã sạch và dễ bảo trì: Không thấy vấn đề cần xử lý trong phạm vi đã review.
- Bảo mật: Chưa đủ bằng chứng — predicate quyền xem assignment/course của API #33 còn mở.

## Đối chiếu thiết kế và DD

Không ghi nhận việc ẩn hạn nộp, điểm tối đa, danh tính khóa học và CTA nộp bài thành finding: phần “Current implementation” của DD nói màn hình chỉ hiển thị title và description trong khi policy còn mở; test source cũng khóa hành vi ẩn các trường này ([00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L19-L24), [04-api-integration.md](../../dd_screens/ST-17-ChiTietBaiTap/04-api-integration.md#L10-L13), [st17-page.spec.ts](../../../src/app/features/student/ST17/pages/st17-page.spec.ts#L27-L42)). Ảnh Stitch là mockup trạng thái đã tải với nhiều trường; DD đang ghi rõ trạng thái mockup, HTML companion và layout mục tiêu chưa thống nhất ([00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L96-L96), [screen.png](../../screen_stitch/03_student/ST-17_chi-tiet-bai-tap/screen.png)). Vì vậy, phần khác biệt nội dung/layout cần quyết định lại ở DD trước khi coi là lỗi UI hiện tại.

## Giới hạn xác minh

Đã đọc source test, không chạy test hoặc dựng giao diện. Kết quả phản ánh source trong workspace; không xác nhận trạng thái triển khai hay kích thước runtime trên trình duyệt.
