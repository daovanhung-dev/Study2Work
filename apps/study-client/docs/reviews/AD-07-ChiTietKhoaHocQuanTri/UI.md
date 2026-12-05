# AD-07 — Rà soát UI

Đối chiếu Stitch, DD màn hình và Angular source hiện tại. Phát hiện 1 lỗi UI đã xác nhận. Rà soát chỉ dựa trên source; hiển thị trên trình duyệt chưa được xác minh.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #23–25 | Minh họa, nội dung và nút mở danh sách trong trạng thái lỗi | **Bug xác nhận:** Khi tải chi tiết gặp lỗi quyền (403), lỗi máy chủ (500) hoặc mất kết nối, màn hình vẫn hiện “Chưa có hồ sơ khóa học để hiển thị” và hướng dẫn chọn lại khóa học. Các lỗi này không chứng minh khóa học không tồn tại, nên thông báo khiến Admin hiểu sai nguyên nhân và cách xử lý. DD yêu cầu phân biệt lỗi truy cập, không tìm thấy và lỗi dịch vụ, đồng thời không hiển thị lỗi như khóa học rỗng. Chỉ nên dùng nội dung “không tìm thấy” cho trường hợp 404; các lỗi còn lại cần thông báo phù hợp với nguyên nhân. Bằng chứng: [ad07-page.html:49](../../../src/app/features/admin/AD07/pages/ad07-page.html#L49), [AD-07_PLAN.md:85](../../screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_PLAN.md#L85), [admin-screen-state.ts:123](../../../src/app/features/admin/admin-screen-state.ts#L123). |

## Đối chiếu các phần còn lại

- Các trường tiêu đề, ID lấy từ route, giảng viên, học phí, trạng thái, ảnh bìa và mô tả được ánh xạ từ response #74; không dùng ID để giả làm mã khóa học.
- Số đăng ký, chuyển đổi, curriculum và tuyên bố chất lượng không được trình bày như dữ liệu thật khi #74 không cung cấp chúng.
- Nút AD-08, AD-09 và AD-12 đang bị khóa trong khi policy/contract liên quan còn mở.
- Layout dùng token giao diện và có breakpoint desktop, tablet, mobile; link có trạng thái focus nhìn thấy được.

