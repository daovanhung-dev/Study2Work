# AD-04 — Chỉnh sửa người dùng: UI review

Đã đối chiếu các thành phần hiện có trong Angular với marker/DD của AD-04 và quy tắc giao diện Study Web. Các nội dung chưa có chính sách được đánh dấu riêng, không kết luận thành bug.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #23 | Email người dùng trong trường thông tin và thẻ xem trước | **CHƯA ĐỦ BẰNG CHỨNG** — Màn hình hiển thị nguyên email ở cả trường chỉ đọc và thẻ xem trước. DD xác nhận email là dữ liệu cá nhân nhưng chưa chốt chính sách hiển thị hoặc che bớt, nên chưa thể kết luận cách hiển thị hiện tại là sai; cần có quyết định chính sách trước khi chấp nhận UI này. [AD-04 template, dòng 77–80](../../../../../apps/study-client/src/app/features/admin/AD04/pages/ad04-page.html#L77-L80) · [thẻ xem trước, dòng 120–126](../../../../../apps/study-client/src/app/features/admin/AD04/pages/ad04-page.html#L120-L126) · [DD về email/PII](../../dd_screens/AD-04-ChinhSuaNguoiDung/01-ui-elements.md#L83-L85). |
