# ST-23 — Review giao diện

**Phạm vi:** path audit mã nguồn Study Web và đối chiếu DD/Stitch, ngày 2026-12-04. Chỉ đọc; không chạy test.

Ảnh clean của Stitch để trống; ảnh numbered/rendered là prototype HTML tĩnh. DD ghi các controls hiện có trong app nhưng không có marker tương ứng trong ảnh. Vì vậy cột Mark dùng `—` cho các control không có marker; không suy diễn sai khác hình ảnh thành bug.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | — | Nút tạo chủ đề, lọc/xóa lọc và phân trang | **BUG ĐÃ XÁC NHẬN [P2]** — Study Web design target yêu cầu control cao tối thiểu 44px. CSS chung đặt `.api-button` tối thiểu 42px, còn nút phân trang bị hạ xuống 36px; template ST-23 áp dụng các class này cho CTA, nút lọc và nút trước/sau. Các control này không đạt kích thước tối thiểu của design target. [Design rule](../../../../../.agents/web-study/design.md#L95), [CSS nút chung](../../../../study-client/src/app/features/student/shared/ui/student-api-page.css#L89-L116), [CSS phân trang](../../../../study-client/src/app/features/student/shared/ui/student-api-community.css#L81-L92), [template ST-23](../../../../study-client/src/app/features/student/ST23/pages/st23-page.html#L11-L39) và [nút phân trang](../../../../study-client/src/app/features/student/ST23/pages/st23-page.html#L100-L121). |
| 2 | — | Bộ chọn thứ tự sắp xếp | **CHƯA ĐỦ BẰNG CHỨNG** — UI hiện không có sort control; inventory nêu mục tiêu filter/sort, nhưng DD ST-23 đang Draft và API #39 chưa chốt giá trị/default của `sort`. Chưa thể kết luận đây là lỗi UI cho tới khi quy tắc sort được duyệt. [Inventory/DD ST-23](../../../../study-client/docs/dd_screens/ST-23-DanhSachThaoLuan/00-overview.md#L17), [UI hiện tại](../../../../study-client/src/app/features/student/ST23/pages/st23-page.html#L18-L39), [câu hỏi API Q-02](../../../../study-server/docs/dd/39_discussions/OPEN_QUESTIONS.md#L12). |

