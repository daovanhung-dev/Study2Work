# Review UI — ST-21 Tiến độ theo khóa học

Phạm vi: đối chiếu marker/DD và Stitch với route, template, trạng thái và shell hiện tại. Source được kiểm tra tĩnh; chưa xác minh runtime đã triển khai. DD đang `BLOCKED`, còn ảnh Stitch gốc gần như trống; `screen_rendered.png` là bản render từ HTML tĩnh nên không được xem là ảnh runtime.

Không có finding UI nào được đánh dấu `BUG ĐÃ XÁC NHẬN`: các khác biệt dưới đây cần chốt lại target thiết kế trước khi kết luận là lỗi.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #1, #2, #10, #11 | Header brand, primary navigation, footer brand và footer links ([DD markers #1–2](../../dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md#L11), [DD markers #10–11](../../dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md#L20), [prototype provenance](../../dd_screens/ST-21-TienDoTheoKhoaHoc/00-overview.md#L84)) | `CHƯA ĐỦ BẰNG CHỨNG` — sau khi qua login gate, route đặt `shell: 'blank'`, nên layout chỉ tạo header/footer rỗng ([route](../../../src/app/features/student/student.route.ts#L123), [shell](../../../src/app/layouts/student/student-layout.html#L7), [blank slots](../../../src/app/layouts/student/student-layout.html#L113)). Bản HTML prototype có brand/nav/footer nhưng PNG gốc không thể hiện các phần tử đó và DD ghi trạng thái BLOCKED. Cần chốt shell/design được duyệt rồi mới kết luận có thiếu UI. |
| 2 | #4, #5 | Page title và summary ([DD markers #4–5](../../dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md#L14), [summary](../../dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md#L15)) | `CHƯA ĐỦ BẰNG CHỨNG` — template đang hiển thị h1 “Tiến độ khóa học” và copy “Tổng quan số bài học đã hoàn thành trong khóa học”, khác title/copy trong DD; tuy nhiên loaded-state copy chưa có thiết kế được duyệt ([template](../../../src/app/features/student/ST21/pages/st21-page.html#L6), [blocker](../../dd_screens/ST-21-TienDoTheoKhoaHoc/05-business-rules.md#L27)). Xác nhận nội dung cuối cùng trước khi yêu cầu đổi copy. |
| 3 | #6–#9 | Empty-state icon, heading, copy và CTA ([DD](../../dd_screens/ST-21-TienDoTheoKhoaHoc/01-ui-elements.md#L16)) | `CHƯA ĐỦ BẰNG CHỨNG` — prototype mô tả empty fallback, còn source hiện render loading/error hoặc thẻ tổng hợp khi có response; `has_content=false` vẫn hiển thị card 0% với thông báo chưa có bài công bố ([template](../../../src/app/features/student/ST21/pages/st21-page.html#L13), [template](../../../src/app/features/student/ST21/pages/st21-page.html#L26)). Điều kiện empty state và hình thái loaded/empty chưa được chốt ([DD](../../dd_screens/ST-21-TienDoTheoKhoaHoc/05-business-rules.md#L31)). |

## Ghi chú

- Các marker trong báo cáo dùng đúng số marker của DD; không tạo marker mới cho nội dung loaded-state chưa có design.
- Source hiện có các trạng thái loading, lỗi có nút thử lại, và progress card; đây là đối chiếu source tĩnh, không xác nhận giao diện đang chạy ở môi trường nào.
