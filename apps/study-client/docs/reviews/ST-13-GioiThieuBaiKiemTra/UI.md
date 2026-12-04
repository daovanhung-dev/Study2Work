# ST-13 — Review UI

Đối chiếu Stitch và DD với template, style ST-13 và Student portal shell hiện tại. Đây là review source tĩnh; chưa xác minh giao diện trên browser hoặc môi trường triển khai.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #7 | Quiz title | **BUG ĐÃ XÁC NHẬN** — Sau khi tải quiz, cùng `item.title` xuất hiện ở cả heading trang (`h1`) và heading trong card (`h2`), khiến tên bài kiểm tra bị lặp. DD có một element tiêu đề quiz tại [marker #7](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L17); template render hai lần tại [h1](../../../src/app/features/student/ST13/pages/st13-page.html#L8) và [h2](../../../src/app/features/student/ST13/pages/st13-page.html#L44). Giữ một tiêu đề chính, đổi hoặc bỏ heading lặp trong card. |
| 2 | #12 | Question count metric | **BUG ĐÃ XÁC NHẬN** — Số câu hỏi hiện được lặp ở badge đầu trang và dòng “Số câu” trong metadata. DD ánh xạ số câu vào một metric tại [marker #12](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L22); template hiển thị cùng `questions.length` ở [badge](../../../src/app/features/student/ST13/pages/st13-page.html#L11) và [metadata](../../../src/app/features/student/ST13/pages/st13-page.html#L57). Chỉ giữ một vị trí hiển thị số liệu này. |

## Chưa đủ bằng chứng

- **CHƯA ĐỦ BẰNG CHỨNG** — Stitch có instructor, cover, trạng thái/lượt thi, số lượt còn lại, CTA ôn bài, lịch sử và các quy định (#8–11, #15, #17–27). Template hiện chỉ render title, duration, passing score, số câu và nút Start ([template](../../../src/app/features/student/ST13/pages/st13-page.html#L40)). DD ghi các giá trị/claim trong ảnh là visual sample và nhiều dữ liệu, policy, lịch sử cùng đích CTA chưa có nguồn đã duyệt ([UI elements](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L46), [business rules](../../dd_screens/ST-13-GioiThieuBaiKiemTra/05-business-rules.md#L31)). Cần chốt phạm vi UI mục tiêu trước khi coi các phần bị lược bỏ là lỗi triển khai.
- **CHƯA ĐỦ BẰNG CHỨNG** — Header và footer được render từ [Student portal shell](../../../src/app/layouts/student/student-layout.html#L62), nhưng nội dung/footer không trùng hoàn toàn Stitch. DD chưa xác nhận đích link và một số nội dung là tĩnh ([UI elements](../../dd_screens/ST-13-GioiThieuBaiKiemTra/01-ui-elements.md#L50)); cần xác nhận shell dùng chung hiện tại là giao diện được duyệt cho ST-13.
