# ST-13 — Review UI

Đối chiếu Stitch và DD với template, style ST-13 và Student portal shell hiện tại. Đây là review source tĩnh; chưa xác minh giao diện trên browser hoặc môi trường triển khai.

## Chưa đủ bằng chứng

- **CHƯA ĐỦ BẰNG CHỨNG** — Stitch có instructor, cover, trạng thái/lượt thi, số lượt còn lại, CTA ôn bài, lịch sử và các quy định (#8–11, #15, #17–27). Template hiện chỉ render title, duration, passing score, số câu và nút Start ([template](../../../src/app/features/student/ST13/pages/st13-page.html#L40)). DD ghi các giá trị/claim trong ảnh là visual sample và nhiều dữ liệu, policy, lịch sử cùng đích CTA chưa có nguồn đã duyệt ([UI elements](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L46), [business rules](../../dd_screens/ST-13-GioiThieuBaiKiemTra/05-business-rules.md#L31)). Cần chốt phạm vi UI mục tiêu trước khi coi các phần bị lược bỏ là lỗi triển khai.
- **CHƯA ĐỦ BẰNG CHỨNG** — Header và footer được render từ [Student portal shell](../../../src/app/layouts/student/student-layout.html#L62), nhưng nội dung/footer không trùng hoàn toàn Stitch. DD chưa xác nhận đích link và một số nội dung là tĩnh ([UI elements](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L50)); cần xác nhận shell dùng chung hiện tại là giao diện được duyệt cho ST-13.
