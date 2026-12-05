# ST-23 — Review giao diện

**Phạm vi:** path audit mã nguồn Study Web và đối chiếu DD/Stitch, ngày 2026-12-04. Chỉ đọc; không chạy test.

Ảnh clean của Stitch để trống; ảnh numbered/rendered là prototype HTML tĩnh. DD ghi các controls hiện có trong app nhưng không có marker tương ứng trong ảnh. Vì vậy cột Mark dùng `—` cho các control không có marker; không suy diễn sai khác hình ảnh thành bug.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | — | Bộ chọn thứ tự sắp xếp | **CHƯA ĐỦ BẰNG CHỨNG** — UI hiện không có sort control; inventory nêu mục tiêu filter/sort, nhưng DD ST-23 đang Draft và API #39 chưa chốt giá trị/default của `sort`. Chưa thể kết luận đây là lỗi UI cho tới khi quy tắc sort được duyệt. [Inventory/DD ST-23](../../../../study-client/docs/dd_screens/ST-23-DanhSachThaoLuan/00-overview.md#L17), [UI hiện tại](../../../../study-client/src/app/features/student/ST23/pages/st23-page.html#L18-L39), [câu hỏi API Q-02](../../../../study-server/docs/dd/39_discussions/OPEN_QUESTIONS.md#L12). |
