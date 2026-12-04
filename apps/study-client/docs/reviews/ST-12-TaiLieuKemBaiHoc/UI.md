# ST-12 — Review giao diện

Ngày review: 2026-12-04

## Kết luận

Chưa xác nhận lỗi code trong giao diện hiện tại. Tài liệu DD đang `DD BLOCKED`, implementation `PARTIAL`, runtime `NOT VERIFIED`; vì vậy khác biệt giữa Stitch và trang đang chạy trong source được ghi là `CHƯA ĐỦ BẰNG CHỨNG`, không kết luận là lỗi so với thiết kế đã duyệt.

## Phạm vi và bằng chứng

- Màn hình: ST-12 — Tài liệu kèm bài học; route `/student/lessons/:lessonId/resources`.
- Đã đối chiếu DD, Stitch screenshot/marker, route, component/template/style, Student shell và test source. Test/build/linter không chạy theo quy trình review chỉ đọc.
- [DD overview](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/00-overview.md#L9), [bảng UI markers](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/01-ui-elements.md), [Stitch notes](../../../../../apps/study-client/docs/screen_stitch/03_student/ST-12_tai-lieu-kem-bai-hoc/ST-12.md), [screenshot](../../../../../apps/study-client/docs/screen_stitch/03_student/ST-12_tai-lieu-kem-bai-hoc/screen.png).

## Findings

| ID | Marker | Trạng thái | Nhận xét và ảnh hưởng | Bằng chứng |
|---|---|---|---|---|
| UI-01 | #5, #8–16 | `CHƯA ĐỦ BẰNG CHỨNG` | Stitch trình bày panel trạng thái kỹ thuật và trạng thái unavailable tĩnh; source hiện render tải, lỗi/thử lại, danh sách tài liệu hoặc empty state. DD ghi rõ loaded-state design chưa được duyệt và Stitch khác source hiện tại. Cần chốt design cho trạng thái có dữ liệu trước khi coi khác biệt là lỗi UI. | [DD overview](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/00-overview.md#L47), [ST-12 template](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.html#L1), [Stitch notes](../../../../../apps/study-client/docs/screen_stitch/03_student/ST-12_tai-lieu-kem-bai-hoc/ST-12.md#L104) |
| UI-02 | #7, #12, #14, #20, #22, #26 | `NOT VERIFIED` | Các nhãn về zero-disclosure, mã hóa, token một lần, refresh 30 giây, WCAG/“Valid Spec” là nội dung tĩnh trong prototype, không phải bằng chứng runtime. Những claim này không có trong template hiện tại; review source không chứng minh được bảo đảm ở deployment hoặc WCAG 2.1 AA. | [UI markers](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/01-ui-elements.md#L53), [ST-12 template](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.html#L1), [DD status](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/00-overview.md#L72) |

## Kiểm tra source đã xác nhận

- Route đăng ký ST-12 với portal shell. Template tách loading (`role=status`), lỗi (`role=alert` và nút thử lại), danh sách, empty state và đường quay lại bài học.
- Thông tin người học ở portal header lấy từ `session.profile()`; marker #2 mô tả tên hard-code trong prototype không còn khớp với source hiện tại.
- Nút mở tài liệu có hit target tối thiểu 44px và focus-visible outline; CSS chuyển hàng tài liệu thành grid ở màn hẹp. Đây là xác minh source tĩnh, không phải kết quả accessibility audit.
- [Route](../../../../../apps/study-client/src/app/features/student/student.route.ts#L88), [page component](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.ts#L35), [template](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.html#L1), [page styles](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.css#L9), [Student shell](../../../../../apps/study-client/src/app/layouts/student/student-layout.html#L100).

## Giới hạn xác minh

- Test source đã được xem; không chạy test/build/linter theo quy tắc review.
- Browser, live API, database, storage và deployed runtime chưa được xác minh.
